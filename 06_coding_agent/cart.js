// E-commerce Cart System 🛒
// ระบบตะกร้าสินค้าสำหรับ E-commerce

const DISCOUNT_THRESHOLD = 1000; // บาท
const DISCOUNT_RATE = 0.10; // 10%

class Cart {
    constructor() {
        this.items = [];
    }

    // เพิ่มสินค้าลงตะกร้า
    addItem({ id, name, price, quantity = 1 }) {
        if (!id || !name || price == null || price < 0) {
            throw new Error('ข้อมูลสินค้าไม่ถูกต้อง');
        }
        if (quantity <= 0) {
            throw new Error('จำนวนสินค้าต้องมากกว่า 0');
        }

        const existing = this.items.find(item => item.id === id);
        if (existing) {
            existing.quantity += quantity;
        } else {
            this.items.push({ id, name, price, quantity });
        }
    }

    // ลบสินค้าออกจากตะกร้า
    removeItem(id) {
        const index = this.items.findIndex(item => item.id === id);
        if (index === -1) {
            throw new Error(`ไม่พบสินค้า id: ${id}`);
        }
        this.items.splice(index, 1);
    }

    // อัพเดทจำนวนสินค้า
    updateQuantity(id, quantity) {
        if (quantity <= 0) {
            throw new Error('จำนวนสินค้าต้องมากกว่า 0');
        }
        const item = this.items.find(item => item.id === id);
        if (!item) {
            throw new Error(`ไม่พบสินค้า id: ${id}`);
        }
        item.quantity = quantity;
    }

    // คำนวณราคารวม (ก่อนส่วนลด)
    calculateTotal() {
        return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    }

    // คำนวณส่วนลด (10% เมื่อซื้อครบ 1,000 บาท)
    calculateDiscount() {
        const total = this.calculateTotal();
        return total > DISCOUNT_THRESHOLD ? total * DISCOUNT_RATE : 0;
    }

    // แสดงสรุปคำสั่งซื้อ
    getOrderSummary() {
        const total = this.calculateTotal();
        const discount = this.calculateDiscount();
        const finalTotal = total - discount;

        return {
            items: this.items.map(item => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                subtotal: item.price * item.quantity,
            })),
            total,
            discount,
            finalTotal,
        };
    }
}

module.exports = { Cart, DISCOUNT_THRESHOLD, DISCOUNT_RATE };
