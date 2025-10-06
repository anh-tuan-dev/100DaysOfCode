# Day 01 — Lộ trình, Mục tiêu và Hướng dẫn Thực hành

Mục tiêu của Ngày 1 là thiết lập môi trường làm việc, nắm bắt yêu cầu bài toán đầu tiên và triển khai lời giải đầu tiên bằng TypeScript. Tài liệu này mô tả chi tiết lộ trình học theo ngày, cách thiết lập, phân tích bài toán "Two Sum", cách chạy mã và những bài học cần rút ra.

## Tổng quan

- Bài tập chính: Two Sum (Tìm hai số có tổng bằng target)
- Ngôn ngữ: TypeScript
- File chính: `Day_01/Two_Sum.ts`

## Mục tiêu của ngày

1. Thiết lập môi trường TypeScript cơ bản (npm, tsc hoặc ts-node).
2. Hiểu rõ đề bài Two Sum và các ràng buộc thường gặp.
3. Viết lời giải đúng và hiệu quả cho Two Sum.
4. Ghi lại tài liệu (README) để dễ theo dõi tiến trình.

## Chuẩn bị môi trường

1. Cài Node.js (phiên bản LTS khuyến nghị).
2. Tạo project nếu cần:
   - khởi tạo npm: `npm init -y`
   - cài TypeScript nếu chưa có: `npm install --save-dev typescript`
   - (tuỳ chọn) cài ts-node để chạy trực tiếp: `npm install --save-dev ts-node`
3. Thiết lập `tsconfig.json` (nếu cần) bằng `npx tsc --init`.

(Trên Windows với bash.exe, các lệnh dùng tương tự như trên Linux/macOS.)

## Đề bài: Two Sum

Mô tả:

- Cho một mảng các số nguyên `nums` và một số mục tiêu `target`, hãy tìm chỉ số của hai số sao cho chúng có tổng bằng `target`.
- Giả sử mỗi đầu vào chỉ có một lời giải duy nhất.
- Không được dùng cùng một phần tử hai lần.

Yêu cầu trả về:

- Một mảng chứa hai chỉ số (index) của hai số thỏa điều kiện.

Ví dụ:

- Input: `nums = [2,7,11,15], target = 9`
- Output: `[0,1]` vì `nums[0] + nums[1] === 9`.

## Phân tích và cách tiếp cận

1. Cách làm thô (Brute force): Duyệt cặp (i, j) kiểm tra tổng -> O(n^2) thời gian, O(1) bộ nhớ.
2. Cách tối ưu (Hash map): Dùng một bản đồ (Map) để lưu giá trị đã duyệt tới chỉ số của chúng. Tại mỗi phần tử nums[i], kiểm tra xem `target - nums[i]` đã tồn tại trong Map chưa:
   - Nếu có: trả về [map.get(target - nums[i]), i]
   - Nếu chưa: lưu nums[i] -> i vào Map.
   - Độ phức tạp: O(n) thời gian, O(n) bộ nhớ.

Lợi ích của cách dùng Map: chỉ duyệt mảng một lần và tra cứu trong O(1) trung bình.

## Mô tả file `Day_01/Two_Sum.ts`

- Hàm chính: `function twoSum(nums: number[], target: number): number[]`
- Kiểm tra ràng buộc đầu vào và trả về mảng hai chỉ số.
- Bao gồm ví dụ dùng trong mã để test nhanh.

(Ghi chú: Mở file `Day_01/Two_Sum.ts` để xem chi tiết cài đặt.)

## Cách chạy và kiểm thử

Có vài cách để chạy file TypeScript trong môi trường local:

1. Biên dịch sang JavaScript rồi chạy bằng Node.js:

   - `npx tsc Day_01/Two_Sum.ts --target ES2018 --module commonjs` (tạo `Day_01/Two_Sum.js`)
   - `node Day_01/Two_Sum.js`

2. Dùng `ts-node` để chạy trực tiếp:

   - `npx ts-node Day_01/Two_Sum.ts`

3. Thiết lập script trong `package.json` (gợi ý):
   - "build": "tsc",
   - "start:day1": "node ./Day_01/Two_Sum.js" (sau khi build)

Ví dụ test nhanh (kết quả mong đợi):

- Input: `[2,7,11,15], 9` -> Output: `[0, 1]`

## Kiểm tra tính đúng đắn và các trường hợp biên

- Mảng có đúng hai phần tử.
- Các số âm và dương.
- Có nhiều giá trị giống nhau (ví dụ `[3,3]` với target `6`) — đảm bảo không dùng cùng chỉ số hai lần.
- Các trường hợp không hợp lệ (tuỳ theo đề bài có thể bỏ qua hoặc ném lỗi) — theo giả sử mỗi input có một lời giải duy nhất.

## Phân tích độ phức tạp

- Thời gian: O(n)
- Bộ nhớ: O(n)

## Ghi chú thực hành

- Viết test đơn vị nếu tiếp tục phát triển (ví dụ dùng Jest hoặc Mocha).
- Ghi log tối thiểu trong mã; dùng console.log cho ví dụ minh họa.
- Ghi rõ biến và sử dụng TypeScript types để tránh lỗi.

## Tài liệu tham khảo

- LeetCode — Two Sum (https://leetcode.com/problems/two-sum/)
- TypeScript docs — https://www.typescriptlang.org/
