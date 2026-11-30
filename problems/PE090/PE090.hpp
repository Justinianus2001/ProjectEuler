/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE090(int cubes) {
	(void)cubes;
	vector<int> masks;
	for (int m = 0; m < (1 << 10); m++) {
		if (__builtin_popcount(m) == 6) {
			int eff = m;
			if ((eff & (1 << 6)) || (eff & (1 << 9))) {
				eff |= (1 << 6) | (1 << 9);
			}
			masks.push_back(eff);
		}
	}

	const pair<int, int> squares[] = {
		{0, 1}, {0, 4}, {0, 9}, {1, 6}, {2, 5}, {3, 6}, {4, 9}, {6, 4}, {8, 1}
	};

	int res = 0;
	int n = masks.size();
	for (int i = 0; i < n; i++) {
		for (int j = i; j < n; j++) {
			bool ok = true;
			for (auto [d1, d2] : squares) {
				bool can = ((masks[i] >> d1) & 1) && ((masks[j] >> d2) & 1);
				bool canRev = ((masks[i] >> d2) & 1) && ((masks[j] >> d1) & 1);
				if (!can && !canRev) {
					ok = false;
					break;
				}
			}
			if (ok) res++;
		}
	}
	return res;
}

//	Title:	Problem 90 - Cube Digit Pairs
//	URL:	https://projecteuler.net/problem=90
//	Input:	PE090(2)
//	Output:	1217
//	Status:	Solved
//	Lang:	C++
