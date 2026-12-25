# Mock Product API Integration

## Project Overview
This project integrates a mock product API into a retail storefront to display product information using JSON data.

## Technologies Used
- HTML
- CSS
- JavaScript
- JSON

## Features
- Mock API data fetching
- Loading state
- Error handling
- Empty state handling
- Product data validation
- Responsive product cards

## Product Details
Each product contains:
- Product ID
- Name
- Category
- Price
- Stock

## Setup
1. Open the project folder in VS Code.
2. Run the project using Live Server.
3. Products are loaded from products.json.

## Testing and Validation

Three test cases were performed:

1. Normal Data: 24 products displayed successfully.
2. Empty Data: "No products found!" message displayed.
3. Invalid Data: Negative product price detected successfully.

All three test cases passed.

## Limitations
- This project uses a local JSON file as a mock API.
- It does not connect to a real backend server.