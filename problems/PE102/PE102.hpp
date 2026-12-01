/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE102() {
	ifstream fin("problems/PE102/PE102.txt");
	if (!fin.is_open()) return -1;

	auto cross = [](long long x1, long long y1, long long x2, long long y2) {
		return x1 * y2 - y1 * x2;
	};

	string line;
	int cnt = 0;
	while (getline(fin, line)) {
		if (line.empty()) continue;
		for (char& c : line) {
			if (c == ',') c = ' ';
		}
		stringstream ss(line);
		long long x1, y1, x2, y2, x3, y3;
		if (ss >> x1 >> y1 >> x2 >> y2 >> x3 >> y3) {
			long long c1 = cross(x2 - x1, y2 - y1, -x1, -y1);
			long long c2 = cross(x3 - x2, y3 - y2, -x2, -y2);
			long long c3 = cross(x1 - x3, y1 - y3, -x3, -y3);
			if ((c1 > 0 && c2 > 0 && c3 > 0) || (c1 < 0 && c2 < 0 && c3 < 0)) {
				cnt++;
			}
		}
	}
	return cnt;
}

//	Title:	Problem 102 - Triangle Containment
//	URL:	https://projecteuler.net/problem=102
//	Input:	PE102()
//	Output:	228
//	Status:	Solved
//	Lang:	C++
