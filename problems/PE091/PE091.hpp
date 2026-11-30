/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE091(int num) {
	int res = num * num * 3;
	for (int x = 1; x <= num; x ++) {
		res += min(num - x, x) * 2;
		for (int y = 1; y < x; y ++) {
			int gcd = __gcd(x, y), baseX = x / gcd, baseY = y / gcd;
			res += min((num - y) / baseX, x / baseY) * 2;
			res += min(y / baseX, (num - x) / baseY) * 2;
		}
	}
	return res;
}

//	Title:	Problem 91 - Right Triangles with Integer Coordinates
//	URL:	https://projecteuler.net/problem=91
//	Input:	PE091(50)
//	Output:	14234
//	Status:	Solved
//	Lang:	C++
