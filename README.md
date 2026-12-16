# BestBhao

BestBhao is a lightweight product search and price-comparison demo. Search the sample catalog, narrow results by category or retailer, sort by price or savings, save finds in this browser, and compare offers in the detail dialog.

## Run locally

From the repository root, start any static HTTP server, for example:

```sh
python -m http.server 5173
```

Then open `http://localhost:5173`.

## Price data

Catalog offers and six-month price trends are illustrative sample data in `src/products.js`; they are not live retailer prices or availability. Store links open retailer search pages for the product name. A production service would need retailer APIs or another verified, regularly refreshed data source.