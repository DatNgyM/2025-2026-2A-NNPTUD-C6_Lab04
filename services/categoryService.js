/**
 * Category Service - HTTP Request Functions
 * Base API URL: /api/v1/categories
 */

const BASE_URL = 'https://api.escuelajs.co/api/v1';

/**
 * Get all categories with optional name filter
 * @param {string} name - Optional name to filter categories
 * @returns {Promise<Array>} Array of categories
 */
export async function getAllCategories(name = '') {
  try {
    let url = `${BASE_URL}/categories`;
    
    // Add name query parameter if provided
    if (name) {
      url += `?name=${encodeURIComponent(name)}`;
    }
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
}

/**
 * Get category by ID
 * @param {number} id - Category ID
 * @returns {Promise<Object>} Category object
 */
export async function getCategoryById(id) {
  try {
    const response = await fetch(`${BASE_URL}/categories/${id}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching category with ID ${id}:`, error);
    throw error;
  }
}

/**
 * Get category by slug
 * @param {string} slug - Category slug
 * @returns {Promise<Object>} Category object
 */
export async function getCategoryBySlug(slug) {
  try {
    // Get all categories and filter by slug
    const categories = await getAllCategories();
    const category = categories.find(cat => cat.slug === slug);
    
    if (!category) {
      throw new Error(`Category with slug "${slug}" not found`);
    }
    
    return category;
  } catch (error) {
    console.error(`Error fetching category with slug ${slug}:`, error);
    throw error;
  }
}

/**
 * Create a new category
 * @param {Object} categoryData - Category data {name, image}
 * @returns {Promise<Object>} Created category object
 */
export async function createCategory(categoryData) {
  try {
    const response = await fetch(`${BASE_URL}/categories`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(categoryData)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error creating category:', error);
    throw error;
  }
}

/**
 * Edit/Update an existing category
 * @param {number} id - Category ID
 * @param {Object} categoryData - Updated category data {name, image}
 * @returns {Promise<Object>} Updated category object
 */
export async function editCategory(id, categoryData) {
  try {
    const response = await fetch(`${BASE_URL}/categories/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(categoryData)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error updating category with ID ${id}:`, error);
    throw error;
  }
}

/**
 * Delete a category
 * @param {number} id - Category ID
 * @returns {Promise<boolean>} True if deleted successfully
 */
export async function deleteCategory(id) {
  try {
    const response = await fetch(`${BASE_URL}/categories/${id}`, {
      method: 'DELETE'
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error deleting category with ID ${id}:`, error);
    throw error;
  }
}

/**
 * Get all products by category ID
 * @param {number} categoryId - Category ID
 * @returns {Promise<Array>} Array of products in the category
 */
export async function getProductsByCategoryId(categoryId) {
  try {
    const response = await fetch(`${BASE_URL}/categories/${categoryId}/products`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching products for category ID ${categoryId}:`, error);
    throw error;
  }
}
