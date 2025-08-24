import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import { Category } from '../../types';
import LoadingSpinner from '../../components/LoadingSpinner';
import Error from '../../components/Error';

const CategoryDetailPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      axios.get(`/api/categories/${id}`)
        .then(response => {
          setCategory(response.data);
          setLoading(false);
        })
        .catch(error => {
          setError('Failed to load category details.');
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <Error message={error} />;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Category: {category?.name}</h1>
      <p>Description: {category?.description}</p>
      {/* Add more category details here */}
    </div>
  );
};

export default CategoryDetailPage;
