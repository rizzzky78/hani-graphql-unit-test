// Import all test queries from the existing file
export const TEST_PRODUCTS_QUERY = `
  query GetAllProducts {
    products {
      id
      meta {
        isAvailable
        stock
        isPurchasable
      }
      slug
      name
      category
      poin
      content
      weight_gr
      image
      price {
        customer
        member
      }
    }
  }
`;

export const TEST_PRODUCTS_BY_CATEGORY_QUERIES = [
  {
    name: "Herbal Products",
    query: `
      query GetHerbalProducts {
        productsByCategory(category: hrb) {
          id
          name
          category
          slug
          price {
            customer
            member
          }
          meta {
            isAvailable
            stock
            isPurchasable
          }
        }
      }
    `,
  },
  {
    name: "Health Food & Beverages",
    query: `
      query GetHealthFoodProducts {
        productsByCategory(category: hfb) {
          id
          name
          category
          content
          poin
        }
      }
    `,
  },
];

export const TEST_PRODUCT_BY_SLUG_QUERIES = [
  {
    name: "Valid existing slug",
    query: `
      query GetProductBySlug {
        productBySlug(slug: "andrographis-centella") {
          id
          meta {
            isAvailable
            stock
            isPurchasable
          }
          slug
          name
          category
          sub_category
          poin
          content
          weight_gr
          image
          description
          price {
            customer
            member
          }
          variant {
            title
            items {
              slug
              name
            }
          }
        }
      }
    `,
  },
];

export const TEST_REVIEWS_BY_PRODUCT_QUERIES = [
  {
    name: "Default pagination",
    query: `
      query GetReviewsDefault {
        reviewsByProductId(productId: "3d6b75ef06") {
          reviews {
            id
            productRef
            date
            name
            rating
            job
            title
            description
          }
          totalReviews
          totalPages
          currentPage
          averageRating
        }
      }
    `,
  },
];

export const TEST_CREATE_PRODUCT_MUTATIONS = [
  {
    name: "Complete product with all fields",
    mutation: `
      mutation CreateCompleteProduct {
        createProduct(input: {
          meta: {
            isAvailable: true
            stock: 50
            isPurchasable: true
          }
          slug: "test-herbal-product-${Date.now()}"
          name: "Test Herbal Product"
          category: hrb
          sub_category: ["Herbal Supplements", "Traditional Medicine"]
          poin: 30
          content: "60 Capsules @300mg"
          weight_gr: 25.5
          image: [
            "https://example.com/product1.jpg",
            "https://example.com/product2.jpg"
          ]
          description: "A comprehensive test product with markdown **formatting** and detailed information."
          price: {
            customer: 95000
            member: 75000
          }
          variant: {
            title: "Size Options"
            items: [
              { slug: "small", name: "Small (30 caps)" },
              { slug: "large", name: "Large (60 caps)" }
            ]
          }
        }) {
          id
          slug
          name
          category
          price {
            customer
            member
          }
          variant {
            title
            items {
              slug
              name
            }
          }
        }
      }
    `,
  },
];

export const TEST_CREATE_REVIEW_MUTATIONS = [
  {
    name: "Complete review",
    mutation: `
      mutation CreateReview {
        createReview(input: {
          productRef: "3d6b75ef06"
          date: "8/12/2025"
          name: "John Doe Test ${Date.now()}"
          rating: 5
          job: "Software Engineer"
          title: "Excellent product!"
          description: "I've been using this product for 3 months and it has exceeded my expectations. Highly recommended for anyone looking for quality herbal supplements."
        }) {
          id
          productRef
          date
          name
          rating
          job
          title
          description
        }
      }
    `,
  },
];