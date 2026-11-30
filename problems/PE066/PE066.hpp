/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE066(int range) {
	auto sumBig = [](string x, string y) {
		int lenX = x.length(), lenY = y.length(), len = max(lenX, lenY), cnt = 0;
		x = string(max(lenY - lenX, 0), '0') + x;
		y = string(max(lenX - lenY, 0), '0') + y;
		for (int i = len - 1; i >= 0; i--) {
			x[i] += y[i] - '0' + cnt;
			cnt = 0;
			if (x[i] > '9') {
				x[i] -= 10;
				cnt = 1;
			}
		}
		if (cnt) x = '1' + x;
		return x;
	};
	auto mulBig = [](string val, int num) {
		int cnt = 0;
		for (int i = (int)val.length() - 1; i >= 0; i--) {
			int temp = (val[i] - '0') * num + cnt;
			val[i] = temp % 10 + '0';
			cnt = temp / 10;
		}
		while (cnt) {
			val = char(cnt % 10 + '0') + val;
			cnt /= 10;
		}
		return val;
	};
	auto greaterBig = [](const string& x, const string& y) {
		if (x.length() != y.length()) return x.length() > y.length();
		return x > y;
	};

	string mx = "0";
	int res = 0;
	for (int d = 2; d <= range; d++) {
		int sqrtD = sqrt(d);
		if (sqrtD * sqrtD == d) continue;

		int m = 0, den = 1, a = sqrtD;
		string hPrev = "1", hCur = to_string(a);
		int step = 0;

		while (true) {
			m = den * a - m;
			den = (d - m * m) / den;
			a = (sqrtD + m) / den;
			step++;
			if (den == 1 && step % 2 == 0) {
				break;
			}
			string hNext = sumBig(mulBig(hCur, a), hPrev);
			hPrev = move(hCur);
			hCur = move(hNext);
		}
		if (greaterBig(hCur, mx)) {
			mx = hCur;
			res = d;
		}
	}
	return res;
}

//	Title:	Problem 66 - Diophantine Equation
//	URL:	https://projecteuler.net/problem=66
//	Input:	PE066(1000)
//	Output:	661
//	Status:	Solved
//	Lang:	C++
