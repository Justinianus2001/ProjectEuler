/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE099() {
	freopen("problems/PE099/PE099.txt", "r", stdin);
	map<long double, int> lst;
	string s;
	for (int i = 1; cin >> s; i ++) {
		int pos = s.find(','), base = stoi(s.substr(0, pos)), exp = stoi(s.substr(pos + 1));
		lst[exp * log(base)] = i;
	}
	cin.clear();
	return rbegin(lst)->second;
}

//	Title:	Problem 99 - Largest Exponential
//	URL:	https://projecteuler.net/problem=99
//	Input:	PE099()
//	Output:	709
//	Status:	Solved
//	Lang:	C++
