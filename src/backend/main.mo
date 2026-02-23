import Map "mo:core/Map";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import Text "mo:core/Text";
import List "mo:core/List";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  include MixinStorage();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Type
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Data Model
  type VideoContent = {
    id : Text;
    title : Text;
    description : Text;
    thumbnailUrl : Text;
    videoUrl : Storage.ExternalBlob;
    duration : Nat;
    genre : Text;
    year : Nat;
  };

  module VideoContent {
    public func compareByTitle(a : VideoContent, b : VideoContent) : Order.Order {
      Text.compare(a.title, b.title);
    };
  };

  let videoMap = Map.empty<Text, VideoContent>();
  let userWatchlists = Map.empty<Principal, List.List<Text>>();

  // Upload Video (Admin only)
  public shared ({ caller }) func uploadVideo(
    id : Text,
    title : Text,
    description : Text,
    thumbnailUrl : Text,
    videoBlob : Storage.ExternalBlob,
    duration : Nat,
    genre : Text,
    year : Nat,
  ) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can upload content");
    };

    let videoContent : VideoContent = {
      id;
      title;
      description;
      thumbnailUrl;
      videoUrl = videoBlob;
      duration;
      genre;
      year;
    };

    videoMap.add(id, videoContent);
  };

  // Get All Videos (accessible to all including guests)
  public query ({ caller }) func getAllVideos() : async [VideoContent] {
    videoMap.values().toArray();
  };

  // Get Videos by Category (accessible to all including guests)
  public query ({ caller }) func getVideosByGenre(genre : Text) : async [VideoContent] {
    let filtered = videoMap.values().toArray().filter(func(v) { v.genre == genre });
    filtered;
  };

  // Search Videos (accessible to all including guests)
  public query ({ caller }) func searchVideos(searchTerm : Text) : async [VideoContent] {
    let filtered = videoMap.values().toArray().filter(func(v) { v.title.toLower().contains(#text(searchTerm.toLower())) });
    filtered.sort(VideoContent.compareByTitle);
  };

  // User Watchlist Functions
  public shared ({ caller }) func addToWatchlist(videoId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add to watchlist");
    };

    switch (videoMap.get(videoId)) {
      case (null) { Runtime.trap("Video not found") };
      case (?_) {
        let currentList = switch (userWatchlists.get(caller)) {
          case (null) { List.empty<Text>() };
          case (?list) { list };
        };
        currentList.add(videoId);
        userWatchlists.add(caller, currentList);
      };
    };
  };

  public shared ({ caller }) func removeFromWatchlist(videoId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can remove from watchlist");
    };

    switch (userWatchlists.get(caller)) {
      case (null) { () };
      case (?list) {
        let updated = list.filter(func(id) { id != videoId });
        userWatchlists.add(caller, updated);
      };
    };
  };

  public query ({ caller }) func getWatchlist() : async [VideoContent] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view watchlist");
    };

    switch (userWatchlists.get(caller)) {
      case (null) { [] };
      case (?list) {
        let videoIds = list.toArray();
        let videos = videoIds.map(func(id) { videoMap.get(id) });
        let filtered = videos.filter(func(opt) { opt != null });
        filtered.map(func(opt) { switch (opt) { case (?video) { video }; case (null) { Runtime.trap("Unexpected null") } } });
      };
    };
  };
};
