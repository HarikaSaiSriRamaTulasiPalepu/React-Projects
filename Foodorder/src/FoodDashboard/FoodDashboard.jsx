
import React, {
  createContext,
  useState,
  useEffect,
  useContext,
  useMemo,
  useCallback,
} from "react";
import "./FoodDashboard.css";

const RestaurantContext = createContext();

function Header() {
  const { restaurantName, deliveryStatus } =
    useContext(RestaurantContext);

  return (
    <div className="header">
      <h1>{restaurantName}</h1>
      <p>🚚 Delivery Status: {deliveryStatus}</p>
    </div>
  );
}

function FoodDashboard() {
  const [foodName, setFoodName] = useState("");
  const [foodPrice, setFoodPrice] = useState("");
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);


  useEffect(() => {
    setMenu([
      { id: 1, name: "Pizza", price: 250 },
      { id: 2, name: "Burger", price: 150 },
      { id: 3, name: "Pasta", price: 200 },
      { id: 4, name: "Sandwich", price: 120 },
    ]);
  }, []);


  const addFood = useCallback(() => {
    if (!foodName || !foodPrice) return;

    const newFood = {
      id: Date.now(),
      name: foodName,
      price: Number(foodPrice),
    };

    setMenu((prev) => [...prev, newFood]);

    setFoodName("");
    setFoodPrice("");
  }, [foodName, foodPrice]);

  const addToCart = useCallback((food) => {
    setCart((prev) => [...prev, food]);
  }, []);

  const removeFromCart = useCallback((index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  }, []);
  const totalAmount = useMemo(() => {
    return cart.reduce((total, item) => total + item.price, 0);
  }, [cart]);

  return (
    <RestaurantContext.Provider
      value={{
        restaurantName: "Foodie Express",
        deliveryStatus: "Available",
      }}
    >
      <div className="container">
        <Header />

        <div className="form-section">
          <h2>Add Food Item</h2>

          <input
            type="text"
            placeholder="Enter Food Name"
            value={foodName}
            onChange={(e) => setFoodName(e.target.value)}
          />

          <input
            type="number"
            placeholder="Enter Price"
            value={foodPrice}
            onChange={(e) => setFoodPrice(e.target.value)}
          />

          <button onClick={addFood}>Add Food</button>
        </div>

        <div className="sections">
          <div className="menu-section">
            <h2>🍔 Menu Items</h2>

            {menu.map((food) => (
              <div className="food-card" key={food.id}>
                <h3>{food.name}</h3>
                <p>₹ {food.price}</p>

                <button onClick={() => addToCart(food)}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>

          <div className="cart-section">
            <h2>🛒 Cart Items</h2>

            {cart.length === 0 ? (
              <p>No Items Added</p>
            ) : (
              cart.map((item, index) => (
                <div className="cart-card" key={index}>
                  <h3>{item.name}</h3>
                  <p>₹ {item.price}</p>

                  <button
                    onClick={() => removeFromCart(index)}
                  >
                    Remove
                  </button>
                </div>
              ))
            )}

            <div className="total">
              Total Amount: ₹ {totalAmount}
            </div>
          </div>
        </div>
      </div>
    </RestaurantContext.Provider>
  );
}

export default FoodDashboard;