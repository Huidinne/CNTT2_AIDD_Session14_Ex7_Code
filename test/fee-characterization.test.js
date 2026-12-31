// Test bao quanh calculateFee: ghi lại hành vi ĐANG CÓ của src/fee.js trước khi dọn, không phải hành vi đúng theo bảng giá.
// Mọi số mong đợi được chép từ lần chạy thật trên code gốc.
const test = require('node:test');
const assert = require('node:assert');
const { calculateFee } = require('../src/fee');

// Xe máy: bậc giờ
test('xe máy gửi đúng 4 giờ: giá 4 giờ đầu', () => {
  assert.strictEqual(calculateFee('motorbike', '07:30', '11:30'), 3000);
});

test('xe máy quá 4 giờ 1 phút: đã tính thêm một giờ', () => {
  assert.strictEqual(calculateFee('motorbike', '07:00', '11:01'), 4000);
});

test('xe máy quá 4 giờ 40 phút: lẻ giờ tính tròn một giờ', () => {
  assert.strictEqual(calculateFee('motorbike', '07:30', '12:10'), 4000);
});

test('xe máy gửi đúng 5 giờ: chỉ thêm một giờ', () => {
  assert.strictEqual(calculateFee('motorbike', '07:00', '12:00'), 4000);
});

test('xe máy gửi 5 giờ 1 phút: thêm hai giờ', () => {
  assert.strictEqual(calculateFee('motorbike', '07:00', '12:01'), 5000);
});

// Xe máy: phụ phí đêm
test('xe máy lấy lúc 21:59: chưa cộng phí đêm', () => {
  assert.strictEqual(calculateFee('motorbike', '17:59', '21:59'), 3000);
});

test('xe máy lấy đúng 22:00: cộng phí đêm', () => {
  assert.strictEqual(calculateFee('motorbike', '18:00', '22:00'), 8000);
});

test('xe máy lấy lúc 23:00 sau 5 giờ: cộng cả giờ thêm và phí đêm', () => {
  assert.strictEqual(calculateFee('motorbike', '18:00', '23:00'), 9000);
});

test('xe máy lấy lúc 05:59: còn cộng phí đêm', () => {
  assert.strictEqual(calculateFee('motorbike', '01:59', '05:59'), 8000);
});

test('xe máy lấy đúng 06:00: hết phí đêm', () => {
  assert.strictEqual(calculateFee('motorbike', '02:00', '06:00'), 3000);
});

// Xe máy: mức tối đa
test('xe máy gửi 15 giờ ban ngày: chưa chạm mức tối đa', () => {
  assert.strictEqual(calculateFee('motorbike', '06:00', '21:00'), 14000);
});

test('xe máy gửi rất lâu, không có phí đêm: chặn ở mức tối đa', () => {
  assert.strictEqual(calculateFee('motorbike', '00:00', '21:59'), 15000);
});

test('xe máy gửi lâu và có phí đêm: vẫn chặn ở mức tối đa', () => {
  assert.strictEqual(calculateFee('motorbike', '06:00', '23:00'), 15000);
});

// Xe đạp: bậc giờ
test('xe đạp gửi đúng 4 giờ: giá 4 giờ đầu', () => {
  assert.strictEqual(calculateFee('bicycle', '07:00', '11:00'), 2000);
});

test('xe đạp quá 4 giờ 1 phút: đã tính thêm một giờ', () => {
  assert.strictEqual(calculateFee('bicycle', '07:00', '11:01'), 2500);
});

test('xe đạp gửi đúng 5 giờ: chỉ thêm một giờ', () => {
  assert.strictEqual(calculateFee('bicycle', '07:00', '12:00'), 2500);
});

test('xe đạp gửi 6 giờ: thêm hai giờ', () => {
  assert.strictEqual(calculateFee('bicycle', '07:00', '13:00'), 3000);
});

// Xe đạp: phụ phí đêm
test('xe đạp lấy lúc 21:59: chưa cộng phí đêm', () => {
  assert.strictEqual(calculateFee('bicycle', '17:59', '21:59'), 2000);
});

test('xe đạp lấy đúng 22:00: cộng phí đêm', () => {
  assert.strictEqual(calculateFee('bicycle', '18:00', '22:00'), 5000);
});

test('xe đạp lấy lúc 23:30: cộng phí đêm', () => {
  assert.strictEqual(calculateFee('bicycle', '21:00', '23:30'), 5000);
});

test('xe đạp lấy lúc 05:59: còn cộng phí đêm', () => {
  assert.strictEqual(calculateFee('bicycle', '01:59', '05:59'), 5000);
});

test('xe đạp lấy đúng 06:00: hết phí đêm', () => {
  assert.strictEqual(calculateFee('bicycle', '02:00', '06:00'), 2000);
});

// Xe đạp: mức tối đa
test('xe đạp gửi 15 giờ ban ngày: chưa chạm mức tối đa', () => {
  assert.strictEqual(calculateFee('bicycle', '06:00', '21:00'), 7500);
});

test('xe đạp gửi rất lâu, không có phí đêm: chặn ở mức tối đa', () => {
  assert.strictEqual(calculateFee('bicycle', '00:00', '21:59'), 8000);
});

test('xe đạp gửi lâu và có phí đêm: vẫn chặn ở mức tối đa', () => {
  assert.strictEqual(calculateFee('bicycle', '06:00', '23:00'), 8000);
});

// Chỗ lạ: code đang chạy khác bảng giá. Giữ nguyên khi dọn; muốn sửa thì hỏi cô Ngọc trước.
// Giờ ra sớm hơn giờ vào thì số phút bị âm, nên code tính như gửi dưới 4 giờ.
test('chỗ lạ: xe máy gửi qua đêm 20:00 đến 07:00 chỉ tính 3.000 đ (bảng giá: 15.000 đ)', () => {
  assert.strictEqual(calculateFee('motorbike', '20:00', '07:00'), 3000);
});

test('chỗ lạ: xe đạp gửi qua đêm 20:00 đến 07:00 chỉ tính 2.000 đ (bảng giá: 8.000 đ)', () => {
  assert.strictEqual(calculateFee('bicycle', '20:00', '07:00'), 2000);
});

test('chỗ lạ: xe máy gửi qua đêm 22:00 đến 05:59 có phí đêm nhưng thiếu giờ thêm (bảng giá: 12.000 đ)', () => {
  assert.strictEqual(calculateFee('motorbike', '22:00', '05:59'), 8000);
});

test('chỗ lạ: xe đạp gửi qua đêm 22:00 đến 05:59 có phí đêm nhưng thiếu giờ thêm (bảng giá: 7.000 đ)', () => {
  assert.strictEqual(calculateFee('bicycle', '22:00', '05:59'), 5000);
});

test('chỗ lạ: loại xe không có trong bảng giá vẫn tính 3.000 đ, không báo lỗi', () => {
  assert.strictEqual(calculateFee('car', '07:00', '23:00'), 3000);
});
