/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE022() {
	freopen("problems/PE022/PE022.txt", "r", stdin);
	int res = 0, len;
	vector<string> lst;
	string str;
	while (getline(cin, str, ',')) {
		lst.push_back(str.substr(1, str.length() - 2));
	}
	len = lst.size();
	sort(begin(lst), end(lst));
	for (int i = 0; i < len; i ++) {
		int sum = 0;
		for (char ch: lst[i]) {
			sum += ch - 'A' + 1;
		}
		res += sum * (i + 1);
	}
	cin.clear();
	return res;
}

//	Title:	Problem 22 - Names Scores
//	URL:	https://projecteuler.net/problem=22
//	Input:	PE022()
//	Output:	871198282
//	Status:	Solved
//	Lang:	C++
