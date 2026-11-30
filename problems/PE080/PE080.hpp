/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE080(int limit) {
	auto addBig = [](const string& a, const string& b) {
		string res;
		int i = (int)a.size() - 1, j = (int)b.size() - 1, carry = 0;
		while (i >= 0 || j >= 0 || carry) {
			int sum = carry;
			if (i >= 0) sum += a[i--] - '0';
			if (j >= 0) sum += b[j--] - '0';
			res.push_back('0' + (sum % 10));
			carry = sum / 10;
		}
		reverse(res.begin(), res.end());
		return res;
	};
	auto subBig = [](const string& a, const string& b) {
		string res;
		int i = (int)a.size() - 1, j = (int)b.size() - 1, borrow = 0;
		while (i >= 0) {
			int diff = (a[i--] - '0') - (j >= 0 ? b[j--] - '0' : 0) - borrow;
			if (diff < 0) {
				diff += 10;
				borrow = 1;
			} else {
				borrow = 0;
			}
			res.push_back('0' + diff);
		}
		while (res.size() > 1 && res.back() == '0') res.pop_back();
		reverse(res.begin(), res.end());
		return res;
	};
	auto geBig = [](const string& a, const string& b) {
		if (a.size() != b.size()) return a.size() > b.size();
		return a >= b;
	};

	int total = 0;
	for (int n = 1; n <= limit; n++) {
		int s = sqrt(n);
		if (s * s == n) continue;

		string a = to_string(5 * n);
		string b = "5";
		while (b.size() < 102) {
			if (geBig(a, b)) {
				a = subBig(a, b);
				b = addBig(b, "10");
			} else {
				a += "00";
				b.insert(b.end() - 1, '0');
			}
		}
		for (int i = 0; i < 100; i++) {
			total += b[i] - '0';
		}
	}
	return total;
}

//	Title:	Problem 80 - Square Root Digital Expansion
//	URL:	https://projecteuler.net/problem=80
//	Input:	PE080(100)
//	Output:	40886
//	Status:	Solved
//	Lang:	C++
