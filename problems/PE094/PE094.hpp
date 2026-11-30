/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

long long PE094(long long maxPerim) {
	long long x = 2, y = 1;
	long long sum = 0;
	while (true) {
		long long perimPlus = 2 * x + 2;   // (a, a, a + 1), a = (2x + 1) / 3
		long long perimMinus = 2 * x - 2;  // (a, a, a - 1), a = (2x - 1) / 3
		if (perimMinus > maxPerim) break;

		if ((2 * x + 1) % 3 == 0 && (2 * x + 1) / 3 > 1 && perimPlus <= maxPerim) {
			sum += perimPlus;
		}
		if ((2 * x - 1) % 3 == 0 && (2 * x - 1) / 3 > 1 && perimMinus <= maxPerim) {
			sum += perimMinus;
		}

		long long nx = 2 * x + 3 * y;
		long long ny = x + 2 * y;
		x = nx;
		y = ny;
	}
	return sum;
}

//	Title:	Problem 94 - Almost Equilateral Triangles
//	URL:	https://projecteuler.net/problem=94
//	Input:	PE094(1000000000)
//	Output:	518408346
//	Status:	Solved
//	Lang:	C++
