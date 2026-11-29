
import { useQuery } from "@tanstack/react-query";

import { CuisineCategories } from "@/features/auth/home/CuisineCategories";
import { FoodRecommendation } from "@/features/auth/home/FoodRecommendation";
import { Hero } from "@/features/auth/home/Hero";
import { MealCategories } from "@/features/auth/home/MealCategories";

import { SectionError } from "@/components/common/SectionError";

import {
  cuisinesQuery,
  mealsQuery,
  recipesCardQuery,
} from "@/api/useRecipes";
import { SectionEmpty } from "@/components/common/SectionEmpty";
import { SectionSkeleton } from "@/components/common/SectionSkeleton";

function Home() {
  const recipes = useQuery(recipesCardQuery({ limit: 4 }));
  const cuisines = useQuery(cuisinesQuery({ limit: 4 }));
  const meals = useQuery(mealsQuery({ limit: 4 }));

  const namedCuisines = (cuisines.data ?? []).filter(
    (cuisine): cuisine is typeof cuisine & { cuisineName: string } =>
      cuisine.cuisineName !== null &&
      cuisine.cuisineName.trim().length > 0,
  );

  return (
    <div className="container mx-auto px-4 md:px-8">
      <Hero />

      {/* Meal Categories */}
      {meals.data !== undefined ? (
        meals.data.length > 0 ? (
          <MealCategories meals={meals.data} />
        ) : (
          <SectionEmpty
            title="Meal Categories"
            description="No meal categories are available yet."
          />
        )
      ) : meals.isPaused ? (
        <SectionError
          title="Meal Categories"
          description="Waiting for an internet connection."
          onRetry={() => void meals.refetch()}
          isRetrying={meals.isFetching}
        />
      ) : meals.isLoading ? (
        <SectionSkeleton label="meal categories" />
      ) : (
        <SectionError
          title="Meal Categories"
          description="We couldn't load meal categories. Please try again."
          onRetry={() => void meals.refetch()}
          isRetrying={meals.isFetching}
        />
      )}

      {/* Food Recommendations */}
      {recipes.data !== undefined ? (
        recipes.data.length > 0 ? (
          <FoodRecommendation recipes={recipes.data} />
        ) : (
          <SectionEmpty
            title="Recommended for you"
            description="New delicious recipes will appear here soon."
          />
        )
      ) : recipes.isPaused ? (
        <SectionError
          title="Recommended for you"
          description="Waiting for an internet connection."
          onRetry={() => void recipes.refetch()}
          isRetrying={recipes.isFetching}
        />
      ) : recipes.isLoading ? (
        <SectionSkeleton label="recommended recipes" />
      ) : (
        <SectionError
          title="Recommended for you"
          description="We couldn't load your recommendations. Please try again."
          onRetry={() => void recipes.refetch()}
          isRetrying={recipes.isFetching}
        />
      )}

      {/* Cuisine Categories */}
      {cuisines.data !== undefined ? (
        namedCuisines.length > 0 ? (
          <CuisineCategories cuisines={namedCuisines} />
        ) : (
          <SectionEmpty
            title="Explore Cuisines"
            description="No cuisine categories are available yet."
          />
        )
      ) : cuisines.isPaused ? (
        <SectionError
          title="Explore Cuisines"
          description="Waiting for an internet connection."
          onRetry={() => void cuisines.refetch()}
          isRetrying={cuisines.isFetching}
        />
      ) : cuisines.isLoading ? (
        <SectionSkeleton label="cuisine categories" />
      ) : (
        <SectionError
          title="Explore Cuisines"
          description="We couldn't load cuisines. Please try again."
          onRetry={() => void cuisines.refetch()}
          isRetrying={cuisines.isFetching}
        />
      )}
    </div>
  );
}

export default Home;
