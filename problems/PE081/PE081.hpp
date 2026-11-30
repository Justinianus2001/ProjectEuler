/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE081() {
	freopen("problems/PE081/PE081.txt", "r", stdin);
	vector<vector<int>> grid;
	string str;
	while (getline(cin, str)) {
		stringstream ss(str);
		vector<int> row;
		while (getline(ss, str, ',')) {
			row.push_back(stoi(str));
		}
		grid.push_back(row);
	}
	function<int(vector<vector<int>>)> dijkstra2DArrayVer1 = [] (vector<vector<int>> grid) {
		struct cell {
			int row, col, val;
			cell() {}
			cell(int r, int c, int v) : row(r), col(c), val(v) {}
		};
		struct compareCell {
			bool operator()(const cell& a, const cell& b) const {
		        return a.val > b.val;
		    }
		};
		int n = grid.size(), m = grid[0].size();
		vector<pair<int, int>> moves = {{1, 0}, {0, 1}};
		vector<vector<int>> dist(n, vector<int>(m, -1));
		priority_queue<cell, vector<cell>, compareCell> pq;
		dist[0][0] = grid[0][0];
		pq.push(cell(0, 0, dist[0][0]));
		while (pq.size()) {
			cell cur = pq.top();
			pq.pop();
			for (pair<int, int> move: moves) {
				int nextRow = cur.row + move.first, nextCol = cur.col + move.second;
				if (nextRow < n && nextCol < m && (dist[nextRow][nextCol] == -1 || cur.val + grid[nextRow][nextCol] < dist[nextRow][nextCol])) {
					dist[nextRow][nextCol] = cur.val + grid[nextRow][nextCol];
					pq.push(cell(nextRow, nextCol, dist[nextRow][nextCol]));
				}
			}
		}
		return dist[n - 1][m - 1];
	};
	cin.clear();
	return dijkstra2DArrayVer1(grid);
}

//	Title:	Problem 81 - Path sum: two ways
//	URL:	https://projecteuler.net/problem=81
//	Input:	PE081()
//	Output:	427337
//	Status:	Solved
//	Lang:	C++
