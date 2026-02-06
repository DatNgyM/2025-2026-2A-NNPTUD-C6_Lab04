/**
 * Backend API Server - Category & Product Management
 * Port: 3000
 */

import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// File paths
const CATEGORIES_FILE = path.join(__dirname, 'data/categories.json');
const PRODUCTS_FILE = path.join(__dirname, 'data/products.json');

// Helper functions
async function readCategories() {
  const data = await fs.readFile(CATEGORIES_FILE, 'utf-8');
  return JSON.parse(data).data;
}

async function writeCategories(categories) {
  const data = { data: categories };
  await fs.writeFile(CATEGORIES_FILE, JSON.stringify(data, null, 2));
}

async function readProducts() {
  const data = await fs.readFile(PRODUCTS_FILE, 'utf-8');
  return JSON.parse(data).data;
}

// ===== CATEGORY ROUTES =====

/**
 * GET /api/v1/categories
 * Get all categories with optional name filter
 * Query params: ?name=Clothes
 */
app.get('/api/v1/categories', async (req, res) => {
  try {
    let categories = await readCategories();
    
    // Filter by name if query param exists
    const { name } = req.query;
    if (name) {
      categories = categories.filter(cat => 
        cat.name.toLowerCase().includes(name.toLowerCase())
      );
    }
    
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/v1/categories/:id
 * Get category by ID
 */
app.get('/api/v1/categories/:id', async (req, res) => {
  try {
    const categories = await readCategories();
    const category = categories.find(cat => cat.id === parseInt(req.params.id));
    
    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }
    
    res.json(category);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/v1/categories/slug/:slug
 * Get category by slug
 */
app.get('/api/v1/categories/slug/:slug', async (req, res) => {
  try {
    const categories = await readCategories();
    const category = categories.find(cat => cat.slug === req.params.slug);
    
    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }
    
    res.json(category);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/v1/categories
 * Create new category
 * Body: { "name": "Category Name", "image": "image_url" }
 */
app.post('/api/v1/categories', async (req, res) => {
  try {
    const { name, image } = req.body;
    
    if (!name || !image) {
      return res.status(400).json({ error: 'Name and image are required' });
    }
    
    const categories = await readCategories();
    
    // Generate new ID
    const maxId = Math.max(...categories.map(cat => cat.id), 0);
    const newId = maxId + 1;
    
    // Generate slug from name
    const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    
    const newCategory = {
      id: newId,
      name,
      slug,
      image,
      creationAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    categories.push(newCategory);
    await writeCategories(categories);
    
    res.status(201).json(newCategory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * PUT /api/v1/categories/:id
 * Update existing category
 * Body: { "name": "Updated Name", "image": "new_image_url" }
 */
app.put('/api/v1/categories/:id', async (req, res) => {
  try {
    const categories = await readCategories();
    const index = categories.findIndex(cat => cat.id === parseInt(req.params.id));
    
    if (index === -1) {
      return res.status(404).json({ error: 'Category not found' });
    }
    
    const { name, image } = req.body;
    
    // Update category
    const updatedCategory = {
      ...categories[index],
      ...(name && { name }),
      ...(image && { image }),
      ...(name && { slug: name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') }),
      updatedAt: new Date().toISOString()
    };
    
    categories[index] = updatedCategory;
    await writeCategories(categories);
    
    res.json(updatedCategory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * DELETE /api/v1/categories/:id
 * Delete category
 */
app.delete('/api/v1/categories/:id', async (req, res) => {
  try {
    const categories = await readCategories();
    const index = categories.findIndex(cat => cat.id === parseInt(req.params.id));
    
    if (index === -1) {
      return res.status(404).json({ error: 'Category not found' });
    }
    
    const deletedCategory = categories[index];
    categories.splice(index, 1);
    await writeCategories(categories);
    
    res.json({ success: true, deleted: deletedCategory });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/v1/categories/:id/products
 * Get all products for a specific category
 */
app.get('/api/v1/categories/:id/products', async (req, res) => {
  try {
    const categoryId = parseInt(req.params.id);
    
    // Check if category exists
    const categories = await readCategories();
    const category = categories.find(cat => cat.id === categoryId);
    
    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }
    
    // Get products for this category
    const products = await readProducts();
    const categoryProducts = products.filter(product => product.categoryId === categoryId);
    
    res.json(categoryProducts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📝 API Base URL: http://localhost:${PORT}/api/v1`);
  console.log('\n📋 Available endpoints:');
  console.log('  GET    /api/v1/categories');
  console.log('  GET    /api/v1/categories?name=Clothes');
  console.log('  GET    /api/v1/categories/:id');
  console.log('  GET    /api/v1/categories/slug/:slug');
  console.log('  POST   /api/v1/categories');
  console.log('  PUT    /api/v1/categories/:id');
  console.log('  DELETE /api/v1/categories/:id');
  console.log('  GET    /api/v1/categories/:id/products');
});
