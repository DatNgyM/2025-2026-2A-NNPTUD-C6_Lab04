/**
 * Demo usage of Category Service functions
 */

// Import the local service for testing
import * as categoryService from './services/localCategoryService.js';

// Uncomment below to use the real API instead
// import * as categoryService from './services/categoryService.js';

async function demo() {
  console.log('=== Category Service Demo ===\n');
  
  try {
    // 1. Get all categories
    console.log('1. Get all categories:');
    const allCategories = await categoryService.getAllCategories();
    console.log(`Found ${allCategories.length} categories`);
    console.log(allCategories.slice(0, 3)); // Show first 3
    console.log('');
    
    // 2. Get all categories filtered by name
    console.log('2. Get categories filtered by name "Clothes":');
    const filteredCategories = await categoryService.getAllCategories('Clothes');
    console.log(filteredCategories);
    console.log('');
    
    // 3. Get category by ID
    console.log('3. Get category by ID (7):');
    const categoryById = await categoryService.getCategoryById(7);
    console.log(categoryById);
    console.log('');
    
    // 4. Get category by slug
    console.log('4. Get category by slug "electronics":');
    const categoryBySlug = await categoryService.getCategoryBySlug('electronics');
    console.log(categoryBySlug);
    console.log('');
    
    // 5. Get products by category ID
    console.log('5. Get products for category ID 7 (Clothes):');
    const products = await categoryService.getProductsByCategoryId(7);
    console.log(`Found ${products.length} products`);
    console.log(products);
    console.log('');
    
    // 6. Create a new category
    console.log('6. Create a new category:');
    const newCategory = await categoryService.createCategory({
      name: 'Books',
      image: 'https://i.imgur.com/example.jpg'
    });
    console.log('Created:', newCategory);
    console.log('');
    
    // 7. Edit a category
    console.log('7. Edit category (update the newly created one):');
    const updatedCategory = await categoryService.editCategory(newCategory.id, {
      name: 'Books & Magazines',
      image: 'https://i.imgur.com/updated.jpg'
    });
    console.log('Updated:', updatedCategory);
    console.log('');
    
    // 8. Delete a category
    console.log('8. Delete category:');
    const deleted = await categoryService.deleteCategory(newCategory.id);
    console.log('Deleted:', deleted);
    console.log('');
    
    console.log('=== Demo completed successfully ===');
    
  } catch (error) {
    console.error('Error in demo:', error.message);
  }
}

// Run the demo
demo();
