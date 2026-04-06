
interface Category {
  id: number;
  name: string;
}

interface Product {
  id: number;
  name: string;
  price: number;
  category: Category;
}


enum UserRole {
  ADMIN = "ADMIN",
  CUSTOMER = "CUSTOMER",
}

class User {
  constructor(
    public id: number,
    public username: string,
    public email: string,
    public role: UserRole
  ) {}
}


interface CartItem {
  product: Product;
  quantity: number;
}

class Cart {
  private items: CartItem[] = [];

  addItem(product: Product, quantity: number): void {
    if (quantity <= 0) {
      throw new Error("A quantidade deve ser maior que zero.");
    }

    const productExists = this.items.some(
      (item) => item.product.id === product.id
    );

    if (productExists) {
      this.items = this.items.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      this.items.push({ product, quantity });
    }
  }

  getTotalItems(): number {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  getFinalPrice(): number {
    return this.items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  }

  getItems(): CartItem[] {
    return this.items;
  }
}


const electronics: Category = {
  id: 1,
  name: "Eletrônicos",
};

const books: Category = {
  id: 2,
  name: "Livros",
};

const notebook: Product = {
  id: 1,
  name: "Notebook",
  price: 3500,
  category: electronics,
};

const mouse: Product = {
  id: 2,
  name: "Mouse Gamer",
  price: 150,
  category: electronics,
};

const book: Product = {
  id: 3,
  name: "Livro de TypeScript",
  price: 80,
  category: books,
};

const adminUser = new User(1, "ana_admin", "ana@email.com", UserRole.ADMIN);
const customerUser = new User(
  2,
  "cliente1",
  "cliente@email.com",
  UserRole.CUSTOMER
);

const cart = new Cart();

cart.addItem(notebook, 1);
cart.addItem(mouse, 2);
cart.addItem(book, 3);
cart.addItem(mouse, 1); // soma a quantidade, sem duplicar no array

console.log("Usuário admin:", adminUser);
console.log("Usuário cliente:", customerUser);
console.log("Itens no carrinho:", cart.getItems());
console.log("Total de itens:", cart.getTotalItems());
console.log("Preço final: R$", cart.getFinalPrice());