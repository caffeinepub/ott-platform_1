import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface VideoContent {
    id: string;
    title: string;
    duration: bigint;
    thumbnailUrl: string;
    year: bigint;
    description: string;
    genre: string;
    videoUrl: ExternalBlob;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addToWatchlist(videoId: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllVideos(): Promise<Array<VideoContent>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getVideosByGenre(genre: string): Promise<Array<VideoContent>>;
    getWatchlist(): Promise<Array<VideoContent>>;
    isCallerAdmin(): Promise<boolean>;
    removeFromWatchlist(videoId: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchVideos(searchTerm: string): Promise<Array<VideoContent>>;
    uploadVideo(id: string, title: string, description: string, thumbnailUrl: string, videoBlob: ExternalBlob, duration: bigint, genre: string, year: bigint): Promise<void>;
}
