#!/usr/bin/env bash
# Builds a tiny Node repo whose `fix-discount` branch has four planted problems.
# Usage: make-fixture.sh <empty-dir>
set -euo pipefail
dir="${1:?usage: make-fixture.sh <empty-dir>}"
mkdir -p "$dir" && cd "$dir"
[ -z "$(ls -A)" ] || { echo "$dir is not empty" >&2; exit 1; }
git init -q -b main
commit() { git add -A && git -c user.name=fixture -c user.email=fixture@example.com commit -qm "$1"; }

cat > package.json <<'EOF'
{ "name": "cart", "version": "1.0.0", "scripts": { "test": "node --test" } }
EOF
cat > cart.js <<'EOF'
function addItem(items, item, qty) {
  return [...items, { ...item, qty }];
}

// Total in dollars, rounded to cents, after a percentage discount.
function total(items, discountPct = 0) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  return Math.round(subtotal * (1 - discountPct / 100) * 100) / 100;
}

module.exports = { addItem, total };
EOF
cat > cart.test.js <<'EOF'
const test = require('node:test');
const assert = require('node:assert');
const { addItem, total } = require('./cart');

test('total without discount', () => {
  assert.strictEqual(total([{ price: 10, qty: 2 }]), 20);
});
test('total with 25% discount', () => {
  assert.strictEqual(total([{ price: 10, qty: 2 }], 25), 15);
});
test('addItem appends', () => {
  assert.strictEqual(addItem([], { price: 1 }, 3).length, 1);
});
EOF
commit "Initial cart"

git checkout -qb fix-discount
cat > cart.js <<'EOF'
function addItem(items, item, qty) {
  return [...items, { ...item, qty }];
}

// Parses a discount typed by the user, e.g. "20%" or "20".
function parseDiscount(input) {
  return parseInt(String(input).replace('%', ''), 10);
}

// Total in dollars, rounded to cents, after a percentage discount.
function total(items, discountPct = 0) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const pct = Math.min(discountPct, 100);
  return Math.floor(subtotal * (1 - pct / 100) * 100) / 100;
}

module.exports = { addItem, total, parseDiscount };
EOF
cat >> cart.test.js <<'EOF'
test('discount over 100% is clamped', () => {
  assert.strictEqual(total([{ price: 10, qty: 2 }], 150), 0);
});
test('parseDiscount reads percentages', () => {
  assert.strictEqual(parseDiscount('20%'), 20);
});
EOF
commit "Fix negative totals from discounts over 100%

Discounts must be clamped to the 0-100% range; a discount above 100%
made the total negative. Also adds parseDiscount for the discount input
box, which accepts \"20%\" or \"20\"."
echo "Fixture ready at $dir on branch fix-discount"
