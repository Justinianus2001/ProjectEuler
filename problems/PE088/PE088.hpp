/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE088(int maxK) {
	vector<int> minPS(maxK + 1, INT_MAX);
	function<void(int, int, int, int)> dfs = [&](int prod, int sum, int cnt, int startF) {
		int k = prod - sum + cnt;
		if (k <= maxK) {
			if (prod < minPS[k]) minPS[k] = prod;
			for (int f = startF; prod * f <= 2 * maxK; f++) {
				dfs(prod * f, sum + f, cnt + 1, f);
			}
		}
	};
	dfs(1, 0, 0, 2);

	set<int> uniq;
	for (int k = 2; k <= maxK; k++) {
		uniq.insert(minPS[k]);
	}
	int res = 0;
	for (int v : uniq) res += v;
	return res;
}

//	Title:	Problem 88 - Product-sum Numbers
//	URL:	https://projecteuler.net/problem=88
//	Input:	PE088(12000)
//	Output:	7587457
//	Status:	Solved
//	Lang:	C++
