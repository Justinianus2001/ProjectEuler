/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE105() {
	ifstream fin("problems/PE105/PE105.txt");
	if (!fin.is_open()) return -1;

	auto isSpecial = [](vector<int>& a) {
		sort(a.begin(), a.end());
		int n = a.size();
		for (int k = 1; 2 * k + 1 <= n; k++) {
			int left = 0, right = 0;
			for (int i = 0; i <= k; i++) left += a[i];
			for (int i = 0; i < k; i++) right += a[n - 1 - i];
			if (left <= right) return false;
		}
		vector<int> sums = {0};
		sums.reserve(1 << n);
		for (int x : a) {
			int sz = sums.size();
			for (int i = 0; i < sz; i++) {
				sums.push_back(sums[i] + x);
			}
		}
		sort(sums.begin(), sums.end());
		for (size_t i = 1; i < sums.size(); i++) {
			if (sums[i] == sums[i - 1]) return false;
		}
		return true;
	};

	string line;
	int totalSum = 0;
	while (getline(fin, line)) {
		if (line.empty()) continue;
		for (char& c : line) {
			if (c == ',') c = ' ';
		}
		stringstream ss(line);
		vector<int> a;
		int v;
		while (ss >> v) a.push_back(v);
		if (!a.empty() && isSpecial(a)) {
			totalSum += accumulate(a.begin(), a.end(), 0);
		}
	}
	return totalSum;
}

//	Title:	Problem 105 - Special Subset Sums: Testing
//	URL:	https://projecteuler.net/problem=105
//	Input:	PE105()
//	Output:	73702
//	Status:	Solved
//	Lang:	C++
