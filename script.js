const products = [
    { name: "Smartphone", price: 800, category: "electronics" },
    { name: "Headphones", price: 150, category: "electronics" },
    { name: "Coffee Maker", price: 100, category: "home appliances" },
    { name: "Blender", price: 250, category: "home appliances" },
    { name: "Laptop", price: 1200, category: "electronics" },
    { name: "T-shirt", price: 50, category: "clothing" },
    { name: "Sneakers", price: 300, category: "clothing" }
  ];

  /* 1  ================== Vi finner produkter som koster under 200. ==================*/
  const billigeVarer = products.filter(product => product.price < 200);
  /*.filter() — iterates through the array and retains only those elements that meet the condition.
    Condition: product.price < 200.*/
  console.log(billigeVarer);

  /* 2  ================== Vi får navnene på produktene. ==================*/
  const names = products.map(object => object.name);
  console.log(names);
  /*extract only the names from the filtered array*/

  /* 3  ================== Vi henter navnene på produkter fra elektronikkkategorien. ==================*/
  const elCategory = products.filter(electro => electro.category === "electronics")
  /*Filter out objects where type === 'electronics'*/
  const elCatName = elCategory.map(object => object.name);
  /*extract only the names from the filtered array*/

  console.log(elCatName);

  /* 4  ================== Vi sjekker om det finnes varer verdt mer enn 1000 og viser true hvis det finnes. ==================*/
  const expensive = products.some(product => product.price >= 1000);
  /*.some() iterates through the array.
    If it finds a product with a price >= 1000, it immediately returns true.
    If there are no such items, it returns false.*/
  console.log(expensive);

  /* 5  ================== Vi får den totale kostnaden for alle varene. ==================*/
  const fullPrice = products.reduce((sum, product) => sum + product.price, 0);
  /*.reduce() iterates over each object in the array.
    sum is the accumulator, initially equal to 0.
    product.price is the price of the current product.*/
  console.log(fullPrice);


