/**
 * Local Category Service - Simulates HTTP Requests using local JSON files
 * For testing without external API
 */

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CATEGORIES_FILE = path.join(__dirname, '../data/categories.json');
const PRODUCTS_FILE = path.join(__dirname, '../data/products.json');

/**
 * Read categories from local file
 */
async function readCategories() {
  const data = await fs.readFile(CATEGORIES_FILE, 'utf-8');
  return JSON.parse(data).data;
}

/**
 * Write categories to local file
 */
async function writeCategories(categories) {
  const data = { data: categories };
  await fs.writeFile(CATEGORIES_FILE, JSON.stringify(data, null, 2));
}

/**
 * Read products from local file
 */
async function readProducts() {
  const data = await fs.readFile(PRODUCTS_FILE, 'utf-8');
  return JSON.parse(data).data;
}

/**
 * Get all categories with optional name filter
 * @param {string} name - Optional name to filter categories
 * @returns {Promise<Array>} Array of categories
 */
export async function getAllCategories(name = '') {
  try {
    const categories = await readCategories();
    
    // Filter by name if provided
    if (name) {
      return categories.filter(cat => 
        cat.name.toLowerCase().includes(name.toLowerCase())
      );
    }
    
    return categories;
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
    const categories = await readCategories();
    const category = categories.find(cat => cat.id === parseInt(id));
    
    if (!category) {
      throw new Error(`Category with ID ${id} not found`);
    }
    
    return category;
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
    const categories = await readCategories();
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
    const categories = await readCategories();
    
    // Generate new ID
    const maxId = Math.max(...categories.map(cat => cat.id), 0);
    const newId = maxId + 1;
    
    // Generate slug from name
    const slug = categoryData.name.toLowerCase().replace(/\s+/g, '-');
    
    const newCategory = {
      id: newId,
      name: categoryData.name,
      slug: slug,
      image: categoryData.image,
      creationAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    categories.push(newCategory);
    await writeCategories(categories);
    
    return newCategory;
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
    const categories = await readCategories();
    const index = categories.findIndex(cat => cat.id === parseInt(id));
    
    if (index === -1) {
      throw new Error(`Category with ID ${id} not found`);
    }
    
    // Update category
    const updatedCategory = {
      ...categories[index],
      ...categoryData,
      slug: categoryData.name ? categoryData.name.toLowerCase().replace(/\s+/g, '-') : categories[index].slug,
      updatedAt: new Date().toISOString()
    };
    
    categories[index] = updatedCategory;
    await writeCategories(categories);
    
    return updatedCategory;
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
    const categories = await readCategories();
    const index = categories.findIndex(cat => cat.id === parseInt(id));
    
    if (index === -1) {
      throw new Error(`Category with ID ${id} not found`);
    }
    
    categories.splice(index, 1);
    await writeCategories(categories);
    
    return true;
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
    const products = await readProducts();
    const filteredProducts = products.filter(
      product => product.categoryId === parseInt(categoryId)
    );
    
    return filteredProducts;
  } catch (error) {
    console.error(`Error fetching products for category ID ${categoryId}:`, error);
    throw error;
  }
}
