
# automation/bill.py

item = "Paneer Tikka"
price = 150
quantity = 2

subtotal = price * quantity
tax = subtotal * 0.05
total = subtotal + tax

print("----- RESTAURANT BILL -----")
print("Item:", item)
print("Quantity:", quantity)
print(f"Subtotal: Rs. {subtotal:.2f}")
print(f"Tax: Rs. {tax:.2f}")
print(f"Total: Rs. {total:.2f}")
