import 'dotenv/config'
import { applicationDefault, getApps, initializeApp } from 'firebase-admin/app'
import { FieldValue, getFirestore } from 'firebase-admin/firestore'

const projectId = process.env.FIREBASE_PROJECT_ID || process.env.VITE_FIREBASE_PROJECT_ID
const app = getApps()[0] ?? initializeApp({
  credential: applicationDefault(),
  ...(projectId ? { projectId } : {}),
})
const db = getFirestore(app)

const categories = [
  { id: 'entree', name: 'Entree', description: 'House-made pasta and fire-kissed mains.', displayOrder: 1 },
  { id: 'appetizer', name: 'Appetizer', description: 'Small plates to start the evening.', displayOrder: 2 },
  { id: 'desert', name: 'Desert', description: 'A sweet finish from the kitchen.', displayOrder: 3 },
]

const products = [
  ['caprese', 'Caprese', 'appetizer', 12, 'Ripe tomatoes, creamy mozzarella, basil, and olive oil.', ['vegetarian'], ['dairy']],
  ['bruschetta', 'Bruschetta', 'appetizer', 10, 'Grilled sourdough topped with tomatoes, basil, and garlic.', ['vegetarian'], ['gluten']],
  ['focaccia', 'Focaccia', 'appetizer', 8, 'Warm rosemary focaccia with sea salt and extra virgin olive oil.', ['vegetarian'], ['gluten']],
  ['cacio-e-pepe', 'Cacio e Pepe', 'entree', 18, 'Silky pecorino sauce, cracked black pepper, and fresh pasta.', ['vegetarian'], ['dairy', 'gluten']],
  ['margherita-pizza', 'Margherita Pizza', 'entree', 16, 'San Marzano tomato, mozzarella, basil, and olive oil.', ['vegetarian'], ['dairy', 'gluten']],
  ['pasta-al-pomodoro', 'Pasta al Pomodoro', 'entree', 17, 'Bronze-cut pasta with slow-simmered tomato and basil.', ['vegetarian'], ['gluten']],
  ['pesto-genovese', 'Pesto Genovese', 'entree', 19, 'Handmade pasta with basil pesto, pine nuts, and parmesan.', ['vegetarian'], ['dairy', 'nuts', 'gluten']],
  ['pesto-pizza', 'Pesto Pizza', 'entree', 18, 'Charred pizza with basil pesto, mozzarella, and cherry tomatoes.', ['vegetarian'], ['dairy', 'gluten', 'nuts']],
  ['ravioli-di-spinaci', 'Ravioli di Spinaci', 'entree', 21, 'Spinach and ricotta ravioli with brown butter and sage.', ['vegetarian'], ['dairy', 'gluten']],
  ['cannoli', 'Cannoli', 'desert', 9, 'Crisp pastry shells filled with sweet ricotta and citrus.', ['vegetarian'], ['dairy', 'gluten']],
  ['panna-cotta', 'Panna Cotta', 'desert', 9, 'Silky vanilla cream with seasonal fruit compote.', ['vegetarian'], ['dairy']],
  ['tiramisu', 'Tiramisu', 'desert', 10, 'Espresso-soaked ladyfingers layered with mascarpone cream.', ['vegetarian'], ['dairy', 'gluten']],
].map(([id, name, categoryId, price, description, dietaryTags, allergens], index) => ({
  id,
  name,
  description,
  price,
  categoryId,
  imageUrl: `https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/${name.replaceAll(' ', '_')}.png`,
  isAvailable: true,
  dietaryTags,
  allergens,
  displayOrder: index + 1,
}))

const batch = db.batch()
const now = FieldValue.serverTimestamp()

for (const category of categories) {
  const { id, ...data } = category
  batch.set(db.collection('categories').doc(id), { ...data, isActive: true, createdAt: now, updatedAt: now }, { merge: true })
}

for (const product of products) {
  const { id, ...data } = product
  batch.set(db.collection('products').doc(id), { ...data, createdAt: now, updatedAt: now }, { merge: true })
}

await batch.commit()
console.log(`Seeded ${categories.length} categories and ${products.length} products in ${projectId || 'the configured Firebase project'}.`)