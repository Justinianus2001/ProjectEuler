/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE109(int maxScore) {
	vector<int> allScores, doubles;
	for (int i = 1; i <= 20; i++) {
		allScores.push_back(i);
		allScores.push_back(2 * i);
		allScores.push_back(3 * i);
		doubles.push_back(2 * i);
	}
	allScores.push_back(25);
	allScores.push_back(50);
	doubles.push_back(50);

	int ways = 0;
	int m = allScores.size();
	for (int d : doubles) {
		if (d < maxScore) ways++; // 1-dart checkout
		for (int i = 0; i < m; i++) {
			if (allScores[i] + d < maxScore) ways++; // 2-dart checkout
			for (int j = i; j < m; j++) {
				if (allScores[i] + allScores[j] + d < maxScore) ways++; // 3-dart checkout
			}
		}
	}
	return ways;
}

//	Title:	Problem 109 - Darts
//	URL:	https://projecteuler.net/problem=109
//	Input:	PE109(100)
//	Output:	38182
//	Status:	Solved
//	Lang:	C++
