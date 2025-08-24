import React from 'react';
import Link from 'next/link';
import axios from 'axios';
import { Category } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';
import Error from '../components/Error';

const CategoriesPage = () => {
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    axios.get('/api/categories')
      .then(response => {
        setCategories(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError('Failed to load categories.');
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <Error message={error} />;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Categories</h1>
      <ul>
        {categories.map(category => (
          <li key={category.id}>
            <Link href={`/categories/${category.id}`}>{category.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoriesPage;
