# RahulShetty - GreenKart Test Plan

## Application Overview

Rahul Shetty Academy "GreenKart" (Selenium Practise) demo e-commerce site used for UI automation practice. This plan covers core user journeys: product search, add-to-cart, cart/checkout interactions, filtering and sorting behaviors, error/edge cases, and accessibility/responsive checks. Assume a fresh browser session and cleared cart for each scenario.

## Test Scenarios

### 1. Product Search & Add-to-Cart

**Seed:** `tests/seed.spec.ts`

#### 1.1. Search Exact Product and Add to Cart

**File:** `tests/product-search-add.spec.ts`

**Steps:**
  1. Assumption: Fresh session, empty cart, site loaded at '/'
    - expect: Page title contains 'GreenKart - veg and fruits kart'
    - expect: Search input `input.search-keyword` is visible
  2. Type 'Brocolli' into the search input and submit or wait for results
    - expect: Search results show at least one product whose name contains 'Brocolli'
    - expect: Visible product card shows price and an 'ADD TO CART' button
  3. Click 'ADD TO CART' on the Brocolli product
    - expect: Cart icon increments (badge count increases) or cart preview shows the item
    - expect: Cart subtotal updates to include Brocolli price
  4. Open cart/checkout preview
    - expect: Added item is listed with correct name, unit price, and quantity 1
  5. Success criteria: item added and visible in cart
    - expect: Failure condition: add has no visible effect or incorrect item/price displayed

#### 1.2. Search By Partial Name (fuzzy)

**File:** `tests/product-partial-search.spec.ts`

**Steps:**
  1. Assumption: Blank cart, fresh page
    - expect: Search input present
  2. Enter partial term 'to' into search input
    - expect: Multiple results matching partial substring (e.g., Tomato, Potato) appear
    - expect: No JS errors and UI remains responsive
  3. Add first two filtered items to cart
    - expect: Cart count equals 2
    - expect: Each added product appears with correct name and price in cart preview

#### 1.3. Add Multiple Different Products and Verify Totals

**File:** `tests/add-multiple-products.spec.ts`

**Steps:**
  1. Assumption: Empty cart
    - expect: Page loaded
  2. Add three different products (e.g., Brocolli, Tomato, Carrot) to cart using their 'ADD TO CART' buttons
    - expect: Cart count equals 3
    - expect: Cart subtotal equals sum of chosen products' prices
    - expect: Opening cart lists all three products with correct prices
  3. Proceed to checkout and verify displayed total equals calculated subtotal
    - expect: Displayed total matches item sum
    - expect: Any taxes/fees (if visible) are described and computed correctly

#### 1.4. Empty Search Results Handling

**File:** `tests/empty-search.spec.ts`

**Steps:**
  1. Assumption: Fresh page
    - expect: Search input present
  2. Enter a random string unlikely to match (e.g., 'xyznonexistent')
    - expect: No products displayed or a clear 'no results' state
    - expect: UI provides no broken cards and remains accessible
  3. Attempt to add to cart when no products visible (negative test)
    - expect: No add-to-cart action is available; application prevents adding non-existent items
    - expect: Failure: page throws error or adds incorrect item

### 2. Cart & Checkout Flow

**Seed:** `tests/seed.spec.ts`

#### 2.1. Cart Quantity Update and Price Recalculation

**File:** `tests/cart-quantity.spec.ts`

**Steps:**
  1. Assumption: Items present in cart (seed or steps add them)
    - expect: Cart lists each product with editable quantity controls
  2. Increase quantity of one product to 3 via UI controls or product page
    - expect: Line-item total equals unit price × quantity
    - expect: Cart subtotal updates accordingly
    - expect: Success: totals remain consistent after page reload
  3. Decrease quantity to 0 or remove item
    - expect: Item removed from cart and subtotal updated
    - expect: If zero not allowed, UI shows validation or prevents it

#### 2.2. Checkout Navigation and Basic Form Validation

**File:** `tests/checkout-validation.spec.ts`

**Steps:**
  1. Assumption: At least one item in cart
    - expect: Checkout button/link visible
  2. Click 'Checkout' and attempt to proceed with incomplete required fields (if checkout form exists)
    - expect: Validation messages appear for required fields
    - expect: Form does not submit with invalid/missing data
  3. Fill valid data and submit
    - expect: Order confirmation or success message appears (or a redirect to a confirmation page)
    - expect: Cart is cleared or confirmation references placed order details

#### 2.3. Invalid Coupon / Discount Handling (if applicable)

**File:** `tests/coupon.spec.ts`

**Steps:**
  1. Assumption: Checkout supports coupons (UI element present)
    - expect: Coupon input visible
  2. Enter invalid coupon code and apply
    - expect: UI shows appropriate error message or rejects code without altering totals
  3. Enter valid coupon (if available) and apply
    - expect: Discount applied and totals recalculated correctly
    - expect: Success criteria: discount amount matches coupon definition; failure if totals mismatch

### 3. Filtering, Sorting & Edge Conditions

**Seed:** `tests/seed.spec.ts`

#### 3.1. Filter/Sort Controls (if present)

**File:** `tests/filter-sort.spec.ts`

**Steps:**
  1. Assumption: Product listing has filter or sort controls
    - expect: Filter/sort controls are visible and accessible
  2. Apply a sort (e.g., price low→high) or category filter
    - expect: Products re-order or filter accordingly
    - expect: First/last product prices reflect requested sorting
  3. Edge case: rapidly toggle filters/sorting repeatedly
    - expect: UI remains stable, no duplication or JS errors
    - expect: Results remain consistent after each action

#### 3.2. Large Cart Volume Handling

**File:** `tests/large-cart.spec.ts`

**Steps:**
  1. Assumption: Ability to add many items via repeated 'ADD TO CART'
    - expect: Site supports at least 10 items without UI breakage
  2. Add the same product repeatedly until quantity increments or multiple lines appear
    - expect: Page remains responsive; totals scale correctly
    - expect: Cart preview and checkout views display all items correctly

### 4. Accessibility & Responsive Checks

**Seed:** `tests/seed.spec.ts`

#### 4.1. Keyboard Navigation and Focus Order

**File:** `tests/accessibility-keyboard.spec.ts`

**Steps:**
  1. Assumption: Fresh page load
    - expect: Tab order moves logically through search input → products → add buttons → cart → checkout
  2. Use keyboard to search and add an item (e.g., focus search, enter term, tab to Add and press Enter)
    - expect: Add-to-cart via keyboard works
    - expect: Focus states are visible and ARIA attributes present where needed

#### 4.2. Responsive Layout (Mobile / Tablet)

**File:** `tests/responsive.spec.ts`

**Steps:**
  1. Assumption: Tests run with viewport emulation for mobile and tablet
    - expect: Header, search, products, and cart are usable at mobile widths
    - expect: No overlapping elements or inaccessible controls
  2. On mobile viewport, open cart and proceed to checkout flow
    - expect: All interactive elements remain reachable and usable
    - expect: Success: checkout flow completes without layout issues
