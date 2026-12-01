/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE108(int target) {
	int threshold = 2 * target - 1;
	for (int n = 1; ; n++) {
		int temp = n;
		int divSq = 1;
		for (int p = 2; p * p <= temp; p += 1 + (p != 2)) {
			if (temp % p == 0) {
				int e = 0;
				while (temp % p == 0) {
					temp /= p;
					e++;
				}
				divSq *= (2 * e + 1);
			}
		}
		if (temp > 1) divSq *= 3;
		if (divSq > threshold) {
			return n;
		}
	}
}

//	Title:	Problem 108 - Diophantine Reciprocals I
//	URL:	https://projecteuler.net/problem=108
//	Input:	PE108(1000)
//	Output:	180180
//	Status:	Solved
//	Lang:	C++
