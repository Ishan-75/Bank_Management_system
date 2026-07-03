import hashlib
pin = input("PIN:")
hash = hashlib.shake_128(pin.encode()).hexdigest()
print(hash)
