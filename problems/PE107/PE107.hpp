/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE107() {
	ifstream fin("problems/PE107/PE107.txt");
	if (!fin.is_open()) return -1;

	vector<tuple<int, int, int>> edges;
	long long totalWeight = 0;
	string line;
	int n = 0;

	while (getline(fin, line)) {
		if (line.empty()) continue;
		for (char& c : line) {
			if (c == ',') c = ' ';
		}
		stringstream ss(line);
		string tok;
		int col = 0;
		while (ss >> tok) {
			if (tok != "-" && n < col) {
				int w = stoi(tok);
				totalWeight += w;
				edges.push_back({w, n, col});
			}
			col++;
		}
		n++;
	}

	sort(edges.begin(), edges.end());
	vector<int> parent(n);
	iota(parent.begin(), parent.end(), 0);
	function<int(int)> findSet = [&](int u) {
		return parent[u] == u ? u : (parent[u] = findSet(parent[u]));
	};

	long long mstWeight = 0;
	for (auto [w, u, v] : edges) {
		int ru = findSet(u), rv = findSet(v);
		if (ru != rv) {
			parent[ru] = rv;
			mstWeight += w;
		}
	}
	return (int)(totalWeight - mstWeight);
}

//	Title:	Problem 107 - Minimal Network
//	URL:	https://projecteuler.net/problem=107
//	Input:	PE107()
//	Output:	259679
//	Status:	Solved
//	Lang:	C++
