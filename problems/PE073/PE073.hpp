/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE073(int range, int num1, int deno1, int num2, int deno2) {
	int res = 0;
	vector<pair<int, int>> st;
	st.reserve(range);
	st.push_back({deno1, deno2});
	while (!st.empty()) {
		auto [l, r] = st.back();
		st.pop_back();
		int m = l + r;
		if (m <= range) {
			res++;
			st.push_back({l, m});
			st.push_back({m, r});
		}
	}
	return res;
}

//	Title:	Problem 73 - Counting Fractions in a Range
//	URL:	https://projecteuler.net/problem=73
//	Input:	PE073(12000, 1, 3, 1, 2)
//	Output:	7295372
//	Status:	Solved
//	Lang:	C++
