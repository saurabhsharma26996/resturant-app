'use client';

import React from 'react';
import {
  Box,
  Typography,
  Divider,
  IconButton,
  Drawer,
  List,
  ListItem,
  Button
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';


const CartDrawer = ({
  isOpen,
  onClose,
  cart = [], // ✅ Default to empty array
  removeItem,
  decreaseQty,
  increaseQty,
  getTotal = () => '0.00', // ✅ Default fallback
  handleSubmitOrder = () => {}
}) => {
  return (
    <Drawer anchor="right" open={isOpen} onClose={onClose}>
      <Box sx={{ width: 400, p: 2 }}>
       <Box display="flex" justifyContent="space-between" alignItems="center">
  <Typography variant="h6">Your Cart</Typography>
  <IconButton onClick={onClose}>
    <CloseIcon />
  </IconButton>
</Box>
        <Divider sx={{ mb: 2 }} />

        {cart.length === 0 ? (
          <Typography color="text.secondary">Your cart is empty.</Typography>
        ) : (
          <>
            <List disablePadding>
              {cart.map((item) => {
                const unitPrice = item.discountPrice || item.price;
                const totalPrice = unitPrice * item.quantity;

                return (
                  <ListItem
                    key={item.id}
                    disableGutters
                    sx={{ mb: 1, alignItems: 'center' }}
                  >
                    <Box
                      sx={{
                        width: 50,
                        height: 50,
                        borderRadius: 1,
                        overflow: 'hidden',
                        mr: 1.5,
                        flexShrink: 0
                      }}
                    >
                      <img
                        src={item.image || 'https://via.placeholder.com/50'}
                        alt={item.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </Box>

                    <Box sx={{ flexGrow: 1 }}>
                      <Typography fontWeight={600}>{item.name}</Typography>
                      <Box display="flex" gap={1} alignItems="center">
                        {item.discountPrice ? (
                          <>
                            <Typography
                              fontSize="0.8rem"
                              color="text.secondary"
                              sx={{ textDecoration: 'line-through' }}
                            >
                              ${item.price.toFixed(2)}
                            </Typography>
                            <Typography fontSize="0.9rem" color="error" fontWeight={600}>
                              ${item.discountPrice.toFixed(2)}
                            </Typography>
                          </>
                        ) : (
                          <Typography fontSize="0.9rem" color="text.secondary">
                            ${item.price.toFixed(2)}
                          </Typography>
                        )}
                      </Box>
                    </Box>

                    <Box display="flex" alignItems="center" gap={1}>
                      <IconButton size="small" onClick={() => decreaseQty(item.id)}>
                        <RemoveIcon fontSize="small" />
                      </IconButton>
                      <Typography>{item.quantity}</Typography>
                      <IconButton size="small" onClick={() => increaseQty(item.id)}>
                        <AddIcon fontSize="small" />
                      </IconButton>
                    </Box>

                    <IconButton onClick={() => removeItem(item.id)}>
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </ListItem>
                );
              })}
            </List>

            <Divider sx={{ my: 2 }} />

            <Box display="flex" justifyContent="space-between">
              <Typography fontWeight="bold">Total:</Typography>
              <Typography fontWeight="bold">${getTotal()}</Typography>
            </Box>

            <Button
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 2 }}
              onClick={() => handleSubmitOrder(cart)}
            >
              Submit Order
            </Button>
          </>
        )}
      </Box>
    </Drawer>
  );
};

export default CartDrawer;
