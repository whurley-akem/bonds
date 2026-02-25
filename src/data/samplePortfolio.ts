export interface PortfolioPosition {
  cusip: string;
  issuer: string;
  type: 'Treasury' | 'Corporate' | 'Municipal';
  coupon: number;
  maturityDate: string;
  rating: string;
  faceValue: number;
  quantity: number;
  purchasePrice: number;
  frequency: number;
  firstCouponDate: string;
}

export const samplePortfolio: PortfolioPosition[] = [
  { cusip: '91282CJK3', issuer: 'US Treasury 4.25% 2027', type: 'Treasury', coupon: 4.25, maturityDate: '2027-03-31', rating: 'AAA', faceValue: 1000, quantity: 50, purchasePrice: 99.72, frequency: 2, firstCouponDate: '2026-03-31' },
  { cusip: '91282CLP1', issuer: 'US Treasury 4.50% 2028', type: 'Treasury', coupon: 4.50, maturityDate: '2028-06-30', rating: 'AAA', faceValue: 1000, quantity: 30, purchasePrice: 100.54, frequency: 2, firstCouponDate: '2026-06-30' },
  { cusip: '91282CMN5', issuer: 'US Treasury 4.125% 2029', type: 'Treasury', coupon: 4.125, maturityDate: '2029-12-15', rating: 'AAA', faceValue: 1000, quantity: 25, purchasePrice: 99.65, frequency: 2, firstCouponDate: '2026-06-15' },
  { cusip: '037833DX7', issuer: 'Apple Inc 3.85% 2028', type: 'Corporate', coupon: 3.85, maturityDate: '2028-05-04', rating: 'AA+', faceValue: 1000, quantity: 20, purchasePrice: 98.45, frequency: 2, firstCouponDate: '2026-05-04' },
  { cusip: '594918BW3', issuer: 'Microsoft 3.50% 2029', type: 'Corporate', coupon: 3.50, maturityDate: '2029-02-12', rating: 'AAA', faceValue: 1000, quantity: 20, purchasePrice: 97.35, frequency: 2, firstCouponDate: '2026-08-12' },
  { cusip: '46625HRU0', issuer: 'JPMorgan 5.04% 2028', type: 'Corporate', coupon: 5.04, maturityDate: '2028-01-28', rating: 'A+', faceValue: 1000, quantity: 15, purchasePrice: 100.45, frequency: 2, firstCouponDate: '2026-07-28' },
  { cusip: '13063DRK8', issuer: 'California GO 5.00% 2034', type: 'Municipal', coupon: 5.00, maturityDate: '2034-04-01', rating: 'AA-', faceValue: 5000, quantity: 10, purchasePrice: 108.75, frequency: 2, firstCouponDate: '2026-04-01' },
  { cusip: '64966MKC5', issuer: 'New York City GO 5.25% 2033', type: 'Municipal', coupon: 5.25, maturityDate: '2033-08-01', rating: 'AA', faceValue: 5000, quantity: 8, purchasePrice: 110.25, frequency: 2, firstCouponDate: '2026-08-01' },
  { cusip: '345370CY1', issuer: 'Ford Motor 6.10% 2032', type: 'Corporate', coupon: 6.10, maturityDate: '2032-08-19', rating: 'BB+', faceValue: 1000, quantity: 10, purchasePrice: 98.15, frequency: 2, firstCouponDate: '2026-08-19' },
  { cusip: '548661EA4', issuer: 'Lumen Tech 7.60% 2028', type: 'Corporate', coupon: 7.60, maturityDate: '2028-09-15', rating: 'B', faceValue: 1000, quantity: 5, purchasePrice: 95.42, frequency: 2, firstCouponDate: '2026-03-15' },
];
