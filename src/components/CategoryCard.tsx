import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface CategoryCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
  gradient: string;
}

const CategoryCard = ({ title, description, image, link, gradient }: CategoryCardProps) => {
  return (
    <Link to={link}>
      <Card className="group relative overflow-hidden hover-lift h-full border-border/50">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className={cn("absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity", gradient)} />
        </div>
        
        <CardContent className="p-6">
          <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-muted-foreground mb-4">{description}</p>
          <div className="flex items-center text-primary font-medium group-hover:gap-3 gap-2 transition-all">
            Shop Now
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default CategoryCard;
