<template>
  <v-container fluid>
    <div class="d-flex align-center justify-space-between mb-6">
      <div>
        <h1 class="text-h5 font-weight-bold">
          {{ isNew ? 'Add Product' : 'Edit Product' }}
        </h1>
        <p class="text-body-2 grey--text mb-0">
          {{ isNew ? 'Create a new product' : 'Update product information' }}
        </p>
      </div>

      <v-btn text color="secondary" to="/products">
        <v-icon left>mdi-arrow-left</v-icon>
        Back to Products
      </v-btn>
    </div>

    <v-card outlined rounded="lg">
      <v-card-title>Product Information</v-card-title>
      <v-divider />

      <v-card-text class="pa-6">
        <v-alert v-if="submitError" type="error" dense text class="mb-4">
          {{ submitError }}
        </v-alert>
        <v-form ref="productForm" @submit.prevent="handleSubmit">
          <v-row>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.title"
                label="Product Name"
                outlined
                dense
                :rules="titleRules"
                required
              />
            </v-col>

            <v-col cols="12" md="6">
              <v-select
                v-model="form.category"
                :items="categories"
                label="Category"
                outlined
                dense
                clearable
                attach
                :menu-props="{
                  offsetY: true,
                  closeOnClick: true,
                  closeOnContentClick: true,
                  maxHeight: 300,
                }"
                :rules="requiredRules"
                required
              />
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field
                v-model.number="form.price"
                label="Price"
                type="number"
                min="0"
                outlined
                dense
                prefix="$"
                :rules="priceRules"
                required
              />
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field
                v-model.number="form.stock"
                label="Stock"
                type="number"
                min="0"
                outlined
                dense
                :rules="stockRules"
                required
              />
            </v-col>

            <v-col cols="12">
              <v-textarea
                v-model="form.description"
                label="Description"
                outlined
                rows="4"
                :rules="requiredRules"
              />
            </v-col>
          </v-row>

          <v-divider class="my-4" />

          <div class="d-flex justify-end">
            <v-btn text color="secondary" to="/products" class="mr-2">
              Cancel
            </v-btn>

            <v-btn
              color="primary"
              type="submit"
              :loading="saving"
              :disabled="saving"
            >
              Create Product
            </v-btn>
          </div>
        </v-form>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script>
export default {
  middleware: 'auth',

  data() {
    return {
      form: {
        title: '',
        category: '',
        price: null,
        stock: null,
        description: '',
      },

      saving: false,
      submitError: null,

      categories: ['beauty', 'fragrances', 'furniture', 'groceries'],

      requiredRules: [(value) => !!value || 'This field is required.'],

      titleRules: [
        (value) => !!value || 'Product name is required.',
        (value) =>
          (value && value.length >= 3) ||
          'Product name must be at least 3 characters.',
      ],

      priceRules: [
        (value) => (value !== null && value !== '') || 'Price is required.',
        (value) => Number(value) >= 0 || 'Price cannot be negative.',
      ],

      stockRules: [
        (value) => (value !== null && value !== '') || 'Stock is required.',
        (value) =>
          (Number.isInteger(Number(value)) && Number(value) >= 0) ||
          'Stock must be a non-negative integer.',
      ],
    }
  },

  computed: {
    isNew() {
      return this.$route.params.id === 'new'
    },
  },
  methods: {
    async handleSubmit() {
      const isValid = this.$refs.productForm.validate()

      if (!isValid) return

      this.saving = true
      this.submitError = null

      try {
        const payload = {
          ...this.form,
          price: Number(this.form.price),
          stock: Number(this.form.stock),
        }

        await this.$store.dispatch('products/addProduct', payload)

        await this.$router.push('/products')
      } catch (error) {
        this.submitError =
          error.response?.data?.message ||
          'Unable to create product. Please try again.'
      } finally {
        this.saving = false
      }
    },
  },
}
</script>
