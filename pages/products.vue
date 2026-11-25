
<template>
  <section class="products-page">
    <div class="page-header">
      <div>
        <h2>Products</h2>
        <p>Manage and view all your products.</p>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="state-card">
      <div class="spinner"></div>
      <p>Loading products...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="state-card">
      <div class="state-icon error-icon">!</div>
      <h3>Something went wrong</h3>
      <p>{{ error }}</p>
      <button class="retry-button" @click="loadProducts">
        Try Again
      </button>
    </div>

    <!-- Empty State -->
    <div v-else-if="products.length === 0" class="state-card">
      <div class="state-icon">📦</div>
      <h3>No products found</h3>
      <p>There are no products to display.</p>
    </div>

    <!-- Products Table -->
    <div v-else class="table-card">
      <div class="table-header">
        <h3>All Products</h3>
        <span>{{ total }} products</span>
      </div>

      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="product in products" :key="product.id">
              <td>
                <div class="product-info">
                  <img
                    :src="product.thumbnail"
                    :alt="product.title"
                    class="product-image"
                  />
                  <span>{{ product.title }}</span>
                </div>
              </td>

              <td>
                <span class="category-badge">
                  {{ product.category }}
                </span>
              </td>

              <td class="price">
                ${{ product.price.toFixed(2) }}
              </td>

              <td>
                <span
                  class="stock-badge"
                  :class="product.stock > 0 ? 'in-stock' : 'out-of-stock'"
                >
                  {{ product.stock > 0 ? product.stock : 'Out of stock' }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  data() {
    return {
      // Page-specific data will go here later.
    }
  },

  computed: {
    products() {
      return this.$store.state.products.products
    },

    total() {
      return this.$store.state.products.total
    },

    loading() {
      return this.$store.state.products.loading
    },

    error() {
      return this.$store.state.products.error
    },
  },

  created() {
    this.loadProducts()
  },

  methods: {
    loadProducts() {
      this.$store.dispatch('products/fetchProducts', {
        limit: 10,
        skip: 0,
      })
    },
  },
}
</script>

<style scoped>
.products-page {
  width: 100%;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.page-header h2 {
  margin: 0 0 6px;
  color: #111827;
  font-size: 24px;
  font-weight: 700;
}

.page-header p {
  margin: 0;
  color: #6b7280;
  font-size: 14px;
}

.table-card,
.state-card {
  overflow: hidden;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  background: #ffffff;
}

.table-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px 24px;
  border-bottom: 1px solid #e5e7eb;
}

.table-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.table-header span {
  color: #6b7280;
  font-size: 13px;
}

.table-wrapper {
  width: 100%;
  overflow-x: auto;
}

table {
  width: 100%;
  min-width: 650px;
  border-collapse: collapse;
  text-align: left;
}

th,
td {
  padding: 16px 24px;
  border-bottom: 1px solid #f1f5f9;
  font-size: 13px;
  white-space: nowrap;
}

th {
  background: #f9fafb;
  color: #6b7280;
  font-size: 12px;
  font-weight: 600;
}

tbody tr:last-child td {
  border-bottom: none;
}

tbody tr:hover {
  background: #fafafa;
}

.product-info {
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 600;
}

.product-image {
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  border-radius: 8px;
  background: #f3f4f6;
  object-fit: cover;
}

.category-badge {
  display: inline-block;
  padding: 5px 10px;
  border-radius: 20px;
  background: #eef2ff;
  color: #4f46e5;
  font-size: 11px;
}

.price {
  font-weight: 600;
  color: #111827;
}

.stock-badge {
  display: inline-block;
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
}

.in-stock {
  background: #dcfce7;
  color: #15803d;
}

.out-of-stock {
  background: #fee2e2;
  color: #b91c1c;
}

.state-card {
  min-height: 280px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px 20px;
  text-align: center;
}

.state-card p {
  color: #6b7280;
  font-size: 14px;
}

.state-card h3 {
  margin: 14px 0 0;
  font-size: 17px;
}

.spinner {
  width: 34px;
  height: 34px;
  border: 3px solid #e5e7eb;
  border-top-color: #6366f1;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.state-icon {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #f3f4f6;
  font-size: 20px;
}

.error-icon {
  background: #fee2e2;
  color: #dc2626;
  font-weight: 700;
}

.retry-button {
  margin-top: 12px;
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  background: #4f46e5;
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.retry-button:hover {
  background: #4338ca;
}

@media (max-width: 768px) {
  .page-header h2 {
    font-size: 21px;
  }

  .table-header {
    padding: 16px;
  }

  th,
  td {
    padding: 14px 16px;
  }
}
</style>
