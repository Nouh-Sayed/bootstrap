document.addEventListener('DOMContentLoaded', async () => {
    const newProductsContainer = document.querySelector('#new-products-container');
  
    try {
      const response = await fetch('/api/products');
      const products = await response.json();
  
      // عرض أول 4 منتجات مثلاً
      const selected = products.slice(0, 4);
  
      selected.forEach(product => {
        const productHTML = `
          <div class="col mb-5">
            <div class="card h-100">
              <!-- Product image-->
              <img class="card-img-top" src="${product.image}" alt="${product.title}" />
              <!-- Product details-->
              <div class="card-body p-4">
                <div class="text-center">
                  <!-- Product name-->
                  <h5 class="fw-bolder">${product.title}</h5>
                  <!-- Product price-->
                  $${product.price.toFixed(2)}
                </div>
              </div>
              <!-- Product actions-->
              <div class="card-footer p-4 pt-0 border-top-0 bg-transparent">
                <div class="text-center">
                  <a class="btn btn-outline-dark mt-auto" href="#">Add to cart</a>
                </div>
              </div>
            </div>
          </div>
        `;
  
        newProductsContainer.innerHTML += productHTML;
      });
    } catch (error) {
      console.error('حدث خطأ أثناء جلب المنتجات:', error);
    }
  });