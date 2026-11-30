/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE093() {
	function<void(vector<double>&, vector<bool>&)> eval = [&](vector<double>& nums, vector<bool>& seen) {
		if (nums.size() == 1) {
			double v = nums[0];
			if (v > 0.5) {
				long long r = llround(v);
				if (fabs(v - r) < 1e-9 && r < (long long)seen.size()) {
					seen[r] = true;
				}
			}
			return;
		}
		int n = nums.size();
		for (int i = 0; i < n; i++) {
			for (int j = i + 1; j < n; j++) {
				vector<double> rest;
				for (int k = 0; k < n; k++) {
					if (k != i && k != j) rest.push_back(nums[k]);
				}
				double a = nums[i], b = nums[j];
				vector<double> cand = {a + b, a - b, b - a, a * b};
				if (fabs(b) > 1e-9) cand.push_back(a / b);
				if (fabs(a) > 1e-9) cand.push_back(b / a);
				for (double c : cand) {
					rest.push_back(c);
					eval(rest, seen);
					rest.pop_back();
				}
			}
		}
	};

	int bestStreak = 0;
	int bestDigits = 0;
	for (int a = 1; a <= 6; a++) {
		for (int b = a + 1; b <= 7; b++) {
			for (int c = b + 1; c <= 8; c++) {
				for (int d = c + 1; d <= 9; d++) {
					vector<bool> seen(3025, false);
					vector<double> nums = {(double)a, (double)b, (double)c, (double)d};
					eval(nums, seen);
					int streak = 0;
					while (streak + 1 < (int)seen.size() && seen[streak + 1]) {
						streak++;
					}
					if (streak > bestStreak) {
						bestStreak = streak;
						bestDigits = a * 1000 + b * 100 + c * 10 + d;
					}
				}
			}
		}
	}
	return bestDigits;
}

//	Title:	Problem 93 - Arithmetic Expressions
//	URL:	https://projecteuler.net/problem=93
//	Input:	PE093()
//	Output:	1258
//	Status:	Solved
//	Lang:	C++
