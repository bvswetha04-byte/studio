import Image from 'next/image';
import Link from 'next/link';

import { caseStudies } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  // For "Recommended" section, we'll just take the first 3
  const recommendedCases = caseStudies.slice(0, 3);

  const getImage = (imageId: string) => {
    return PlaceHolderImages.find((img) => img.id === imageId);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Clinical Case Library</h1>
        <p className="text-muted-foreground">
          Welcome back! Explore cases, practice skills, and track your progress.
        </p>
      </div>

      <section>
        <h2 className="text-2xl font-semibold font-headline mb-4">
          Recommended For You
        </h2>
        <Carousel
          opts={{
            align: 'start',
          }}
          className="w-full"
        >
          <CarouselContent>
            {recommendedCases.map((study) => {
              const image = getImage(study.imageId);
              return (
                <CarouselItem key={study.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Link href={`/cases/${study.id}`} className="block group">
                      <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-lg hover:border-primary">
                        <CardHeader className="p-0">
                          {image && (
                            <Image
                              src={image.imageUrl}
                              alt={image.description}
                              width={600}
                              height={400}
                              className="w-full h-48 object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                              data-ai-hint={image.imageHint}
                            />
                          )}
                        </CardHeader>
                        <CardContent className="p-6">
                           <CardTitle className="text-xl font-headline mb-2">{study.title}</CardTitle>
                          <CardDescription className="line-clamp-2">{study.description}</CardDescription>
                          <div className="flex flex-wrap gap-2 mt-4">
                            {study.tags.map((tag) => (
                              <Badge key={tag} variant="secondary">{tag}</Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </section>

      <section>
        <h2 className="text-2xl font-semibold font-headline mb-4">
          All Case Studies
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map((study) => {
            const image = getImage(study.imageId);
            return (
              <Link href={`/cases/${study.id}`} key={study.id} className="block group">
                <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary hover:-translate-y-1 flex flex-col">
                  {image && (
                    <div className="overflow-hidden">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      width={600}
                      height={400}
                      className="w-full h-48 object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                      data-ai-hint={image.imageHint}
                    />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-xl font-headline">{study.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <CardDescription>{study.description}</CardDescription>
                  </CardContent>
                  <div className="p-6 pt-0 flex justify-between items-center">
                    <div className="flex flex-wrap gap-2">
                        {study.tags.map((tag) => (
                          <Badge key={tag} variant="secondary">{tag}</Badge>
                        ))}
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary" />
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
