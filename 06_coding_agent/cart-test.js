// Tests สำหรับ E-commerce Cart System
const assert = require('assert');
const { Cart } = require('./cart');

// ตัวอย่างสินค้า
const sampleProducts = [
    { id: 1, name: 'เสื้อยืด', price: 299, quantity: 1 },
    { id: 2, name: 'กางเกง', price: 499, quantity: 2 },
    { id: 3, name: 'รองเท้า', price: 799, quantity: 1 },
];

function testAddItem() {
    console.log('🧪 Testing addItem...');
    const cart = new Cart();

    cart.addItem(sampleProducts[0]);
    assert.strictEqual(cart.items.length, 1);
    assert.strictEqual(cart.items[0].name, 'เสื้อยืด');
    console.log('✅ เพิ่มสินค้าใหม่ได้');

    // เพิ่มสินค้าเดิม - ควรรวม quantity
    cart.addItem({ id: 1, name: 'เสื้อยืด', price: 299, quantity: 2 });
    assert.strictEqual(cart.items.length, 1);
    assert.strictEqual(cart.items[0].quantity, 3);
    console.log('✅ รวม quantity ของสินค้าเดิมได้');

    // เพิ่มสินค้าที่สอง
    cart.addItem(sampleProducts[1]);
    assert.strictEqual(cart.items.length, 2);
    console.log('✅ เพิ่มสินค้าหลายชิ้นได้');

    // ทดสอบ validation
    assert.throws(() => cart.addItem({ id: null, name: 'X', price: 100 }), /ไม่ถูกต้อง/);
    assert.throws(() => cart.addItem({ id: 99, name: 'X', price: 100, quantity: 0 }), /ต้องมากกว่า 0/);
    console.log('✅ Validation ทำงานถูกต้อง');
}

function testRemoveItem() {
    console.log('\n🧪 Testing removeItem...');
    const cart = new Cart();
    cart.addItem(sampleProducts[0]);
    cart.addItem(sampleProducts[1]);

    cart.removeItem(1);
    assert.strictEqual(cart.items.length, 1);
    assert.strictEqual(cart.items[0].id, 2);
    console.log('✅ ลบสินค้าได้');

    // ลบสินค้าที่ไม่มีในตะกร้า
    assert.throws(() => cart.removeItem(999), /ไม่พบสินค้า/);
    console.log('✅ แจ้งเตือนเมื่อไม่พบสินค้า');
}

function testUpdateQuantity() {
    console.log('\n🧪 Testing updateQuantity...');
    const cart = new Cart();
    cart.addItem(sampleProducts[0]);

    cart.updateQuantity(1, 5);
    assert.strictEqual(cart.items[0].quantity, 5);
    console.log('✅ อัพเดทจำนวนสินค้าได้');

    assert.throws(() => cart.updateQuantity(1, 0), /ต้องมากกว่า 0/);
    assert.throws(() => cart.updateQuantity(999, 1), /ไม่พบสินค้า/);
    console.log('✅ Validation ทำงานถูกต้อง');
}

function testCalculateTotal() {
    console.log('\n🧪 Testing calculateTotal...');
    const cart = new Cart();

    assert.strictEqual(cart.calculateTotal(), 0);
    console.log('✅ ตะกร้าว่าง total = 0');

    cart.addItem({ id: 1, name: 'A', price: 100, quantity: 3 });
    cart.addItem({ id: 2, name: 'B', price: 200, quantity: 2 });
    // 100*3 + 200*2 = 700
    assert.strictEqual(cart.calculateTotal(), 700);
    console.log('✅ คำนวณราคารวมถูกต้อง');
}

function testCalculateDiscount() {
    console.log('\n🧪 Testing calculateDiscount...');
    const cart = new Cart();

    // น้อยกว่า 1000 - ไม่มีส่วนลด
    cart.addItem({ id: 1, name: 'A', price: 500, quantity: 1 });
    assert.strictEqual(cart.calculateDiscount(), 0);
    console.log('✅ ไม่มีส่วนลดเมื่อซื้อน้อยกว่า 1,000 บาท');

    // พอดี 1000 - ไม่มีส่วนลด (ต้องมากกว่า 1,000 บาท)
    const cart2 = new Cart();
    cart2.addItem({ id: 10, name: 'X', price: 1000, quantity: 1 });
    assert.strictEqual(cart2.calculateDiscount(), 0);
    console.log('✅ ไม่มีส่วนลดเมื่อซื้อพอดี 1,000 บาท (ต้องมากกว่า)');

    // มากกว่า 1000 - ลด 10%
    cart.addItem({ id: 2, name: 'B', price: 600, quantity: 1 });
    // total = 1100, discount = 110
    assert.strictEqual(cart.calculateDiscount(), 110);
    console.log('✅ ส่วนลด 10% เมื่อซื้อมากกว่า 1,000 บาท');
}

function testGetOrderSummary() {
    console.log('\n🧪 Testing getOrderSummary...');
    const cart = new Cart();
    cart.addItem({ id: 1, name: 'เสื้อยืด', price: 299, quantity: 2 });
    cart.addItem({ id: 2, name: 'รองเท้า', price: 799, quantity: 1 });

    const summary = cart.getOrderSummary();
    // total = 299*2 + 799 = 1397
    assert.strictEqual(summary.total, 1397);
    assert.strictEqual(Math.round(summary.discount * 100) / 100, 139.7);
    assert.strictEqual(Math.round(summary.finalTotal * 100) / 100, 1257.3);
    assert.strictEqual(summary.items.length, 2);
    assert.strictEqual(summary.items[0].subtotal, 598);
    console.log('✅ สรุปคำสั่งซื้อถูกต้อง');
    console.log('📋 Order Summary:');
    console.log(`   สินค้า: ${summary.items.map(i => `${i.name} x${i.quantity}`).join(', ')}`);
    console.log(`   ราคารวม: ${summary.total} บาท`);
    console.log(`   ส่วนลด: ${summary.discount} บาท`);
    console.log(`   ราคาสุทธิ: ${summary.finalTotal} บาท`);
}

function runAllTests() {
    console.log('🚀 Starting E-commerce Cart System Tests\n');

    try {
        testAddItem();
        testRemoveItem();
        testUpdateQuantity();
        testCalculateTotal();
        testCalculateDiscount();
        testGetOrderSummary();

        console.log('\n🎉 All tests passed! Cart system is working correctly.');
    } catch (error) {
        console.error('\n❌ Test failed:', error.message);
        process.exit(1);
    }
}

if (require.main === module) {
    runAllTests();
}

module.exports = { runAllTests };
