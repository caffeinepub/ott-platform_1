import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

interface GenreFilterProps {
  genres: string[];
  selectedGenre?: string;
}

export default function GenreFilter({ genres, selectedGenre }: GenreFilterProps) {
  const navigate = useNavigate();

  const handleGenreClick = (genre: string) => {
    if (genre === 'All') {
      navigate({ to: '/' });
    } else {
      navigate({ to: '/category/$genre', params: { genre } });
    }
  };

  const allGenres = ['All', ...genres];

  return (
    <ScrollArea className="w-full whitespace-nowrap">
      <div className="flex gap-2 pb-4">
        {allGenres.map((genre) => (
          <Button
            key={genre}
            variant={selectedGenre === genre || (!selectedGenre && genre === 'All') ? 'default' : 'outline'}
            onClick={() => handleGenreClick(genre)}
            className={
              selectedGenre === genre || (!selectedGenre && genre === 'All')
                ? 'bg-gradient-to-r from-accent-vibrant to-accent-electric'
                : 'border-border/60 hover:bg-accent/20'
            }
          >
            {genre}
          </Button>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
