'use client';

import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Button,
  Box,
  Snackbar,
  TextField,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Grid,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import MuiAlert from '@mui/material/Alert';
import { useState } from 'react';
import CartDrawer from '../components/Drawer/cartDrawer';
import { motion, AnimatePresence } from 'framer-motion';

// ✅ Category icon mapping
const categoryIcons = {
  dessert: '🍰',
  drinks: '🥤',
  breakfast: '🍳',
  lunch: '🍱',
  dinner: '🍽️',
  sweet: '🍬',
};

const sampleMenu = {
  dessert: [
    { id: 1, name: 'Chocolate Cake', price: 5.0, discountPrice: 4.5, image: 'https://source.unsplash.com/80x60/?chocolate-cake', type: 'veg' },
    { id: 2, name: 'Ice Cream', price: 3.0, image: 'https://source.unsplash.com/80x60/?ice-cream', type: 'veg' },
  ],
  drinks: [
    { id: 3, name: 'Coca-Cola', price: 2.0, image: 'https://source.unsplash.com/80x60/?coca-cola', type: 'veg' },
    { id: 4, name: 'Orange Juice', price: 3.0, discountPrice: 2.5, image: 'https://source.unsplash.com/80x60/?orange-juice', type: 'veg' },
  ],
  meals: {
    lunch: [
      { id: 5, name: 'Grilled Chicken', price: 8.5, image: 'https://source.unsplash.com/80x60/?grilled-chicken', type: 'non-veg' },
      { id: 6, name: 'Veggie Wrap', price: 6.0, discountPrice: 5.0, image: 'https://source.unsplash.com/80x60/?veggie-wrap', type: 'veg' },
    ],
    dinner: [
      { id: 7, name: 'Steak', price: 12.5, image: 'https://source.unsplash.com/80x60/?steak', type: 'non-veg' },
      { id: 8, name: 'Salmon', price: 11.0, discountPrice: 9.5, image: 'https://source.unsplash.com/80x60/?salmon', type: 'non-veg' },
    ],
    breakfast: [
      { id: 9, name: 'Pancakes', price: 5.0, image: 'https://source.unsplash.com/80x60/?pancakes', type: 'veg' },
      { id: 10, name: 'Omelette', price: 4.0, image: 'https://source.unsplash.com/80x60/?omelette', type: 'veg' },
    ],
    sweet: [
      { id: 11, name: 'Gulab Jamun', price: 3.0, image: 'https://source.unsplash.com/80x60/?gulab-jamun', type: 'veg' },
      { id: 12, name: 'Rasgulla', price: 2.5, image: 'https://source.unsplash.com/80x60/?rasgulla', type: 'veg' },
    ],
  },
};

export default function MenuPage() {
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [search, setSearch] = useState('');
  const [filterVeg, setFilterVeg] = useState(true);
  const [filterNonVeg, setFilterNonVeg] = useState(true);

  // ✅ Filter function (inside component)
  const filterItems = (items) =>
    items.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
      const matchesFilter =
        (filterVeg && item.type === 'veg') || (filterNonVeg && item.type === 'non-veg');
      return matchesSearch && matchesFilter;
    });

  const toggleCartDrawer = () => setCartDrawerOpen(!cartDrawerOpen);

  const addToCart = (item) => {
    const existing = cart.find((i) => i.id === item.id);
    if (existing) {
      setCart(cart.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
    setSnackbarMessage(`${item.name} added to cart`);
    setSnackbarOpen(true);
  };

  const increaseQty = (id) => {
    setCart(cart.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item)));
  };

  const decreaseQty = (id) => {
    setCart(
      cart.map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item)).filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => setCart(cart.filter((item) => item.id !== id));

  const getTotal = () =>
    cart.reduce((acc, item) => acc + (item.discountPrice || item.price) * item.quantity, 0).toFixed(2);

  const handleSubmitOrder = async (cartItems) => {
    if (cartItems.length === 0) return;

    const orderData = {
      table: getTableNumberFromURL(),
      items: cartItems,
      total: getTotal(),
      timestamp: new Date().toISOString(),
    };

    try {
      const res = await fetch('/api/submit-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });

      if (res.ok) {
        setCart([]);
        setSnackbarMessage('✅ Order placed successfully!');
        setSnackbarOpen(true);
      } else {
        throw new Error('Server error');
      }
    } catch (err) {
      setSnackbarMessage('❌ Failed to place order');
      setSnackbarOpen(true);
    }
  };

  const getTableNumberFromURL = () => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      return params.get('table') || 'unknown';
    }
    return 'unknown';
  };

const renderMenuItem = (item) => {
  const cartItem = cart.find((i) => i.id === item.id);

  return (
    <motion.div
      key={item.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
          py: 1.5,
          borderBottom: '1px solid',
          borderColor: 'divider',
          '@media(min-width:600px)': {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          },
        }}
      >
        {/* 🍽️ Image */}
        <Box sx={{ width: 80, height: 60, flexShrink: 0 }}>
          <img
            src={item.image}
            alt={item.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: 8,
            }}
          />
        </Box>

        {/* 📋 Details */}
        <Box sx={{ flexGrow: 1, width: '100%' }}>
          {/* 🧾 First Row: Name + Veg + Button */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              flexDirection: { xs: 'row', sm: 'row' },
              gap: 1,
            }}
          >
            {/* Item Name + Veg/Non-Veg */}
            <Box display="flex" alignItems="center" gap={1} sx={{ flexGrow: 1 }}>
              <Typography fontWeight={600}>{item.name}</Typography>
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: item.type === 'veg' ? 'green' : 'red',
                }}
              />
            </Box>

            {/* Add/Qty Buttons */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              {cartItem ? (
                <>
                  <Button variant="outlined" size="small" onClick={() => decreaseQty(item.id)}>
                    -
                  </Button>
                  <Typography>{cartItem.quantity}</Typography>
                  <Button variant="outlined" size="small" onClick={() => increaseQty(item.id)}>
                    +
                  </Button>
                </>
              ) : (
                <Button variant="outlined" size="small" onClick={() => addToCart(item)}>
                  Add
                </Button>
              )}
            </Box>
          </Box>

          {/* 💸 Second Row: Price Info */}
          <Box
            sx={{
              mt: 0.5,
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              flexWrap: 'wrap',
            }}
          >
            {item.discountPrice ? (
              <>
                <Typography
                  fontSize="0.85rem"
                  sx={{ textDecoration: 'line-through' }}
                  color="text.secondary"
                >
                  ${item.price.toFixed(2)}
                </Typography>
                <Typography fontSize="0.95rem" fontWeight={600} color="error">
                  ${item.discountPrice.toFixed(2)}
                </Typography>
                <Box
                  sx={{
                    fontSize: '0.7rem',
                    color: 'success.main',
                    fontWeight: 500,
                    border: '1px solid',
                    borderColor: 'success.light',
                    px: 0.5,
                    borderRadius: 1,
                  }}
                >
                  Save {Math.round(((item.price - item.discountPrice) / item.price) * 100)}%
                </Box>
              </>
            ) : (
              <Typography color="text.secondary" fontSize="0.9rem">
                ${item.price.toFixed(2)}
              </Typography>
            )}
          </Box>
        </Box>
      </Box>
    </motion.div>
  );
};


  return (
    <Box>
      <Grid container spacing={2} mb={2} alignItems="center">
        <Grid size={{ xs: 12, md: 4 }}>
          <Typography variant="h4" gutterBottom>Menu</Typography>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <TextField fullWidth label="Search" size="small" value={search} onChange={(e) => setSearch(e.target.value)} />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <FormGroup row>
            <FormControlLabel control={<Checkbox checked={filterVeg} onChange={() => setFilterVeg(!filterVeg)} />} label="Veg 🟢" />
            <FormControlLabel control={<Checkbox checked={filterNonVeg} onChange={() => setFilterNonVeg(!filterNonVeg)} />} label="Non-Veg 🔴" />
          </FormGroup>
        </Grid>
      </Grid>

      <Box position="fixed" bottom={24} right={24} zIndex={1300}>
        <Button variant="contained" startIcon={<ShoppingCartIcon />} onClick={toggleCartDrawer}>
          Cart ({cart.length})
        </Button>
      </Box>

      {/* Dessert */}
      {filterItems(sampleMenu.dessert).length > 0 && (
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}><Typography>{categoryIcons.dessert} Dessert</Typography></AccordionSummary>
          <AccordionDetails>
            <AnimatePresence>
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }}>
                {filterItems(sampleMenu.dessert).map(renderMenuItem)}
              </motion.div>
            </AnimatePresence>
          </AccordionDetails>
        </Accordion>
      )}

      {/* Drinks */}
      {filterItems(sampleMenu.drinks).length > 0 && (
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}><Typography>{categoryIcons.drinks} Soft Drinks</Typography></AccordionSummary>
          <AccordionDetails>
            <AnimatePresence>
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }}>
                {filterItems(sampleMenu.drinks).map(renderMenuItem)}
              </motion.div>
            </AnimatePresence>
          </AccordionDetails>
        </Accordion>
      )}

      {/* Meals */}
      {Object.entries(sampleMenu.meals).map(([category, items]) => {
        const filteredItems = filterItems(items);
        if (filteredItems.length === 0) return null;
        return (
          <Accordion key={category}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}><Typography>{categoryIcons[category] || '🍽️'} {category.charAt(0).toUpperCase() + category.slice(1)}</Typography></AccordionSummary>
            <AccordionDetails>
              <AnimatePresence>
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }}>
                  {filteredItems.map(renderMenuItem)}
                </motion.div>
              </AnimatePresence>
            </AccordionDetails>
          </Accordion>
        );
      })}

      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={toggleCartDrawer}
        cart={cart}
        removeItem={removeItem}
        decreaseQty={decreaseQty}
        increaseQty={increaseQty}
        getTotal={getTotal}
        handleSubmitOrder={handleSubmitOrder}
      />

      <Snackbar open={snackbarOpen} autoHideDuration={2000} onClose={() => setSnackbarOpen(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <MuiAlert onClose={() => setSnackbarOpen(false)} severity="success" elevation={6} variant="filled">
          {snackbarMessage}
        </MuiAlert>
      </Snackbar>
    </Box>
  );
}
