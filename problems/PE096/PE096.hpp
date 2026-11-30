/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE096() {
	freopen("problems/PE096/PE096.txt", "r", stdin);
	vector<vector<int>> sudoku, solvedSudoku;
	vector<vector<vector<bool>>> square;
	vector<vector<bool>> row, col;
	int res = 0;
	string s;
	bool ok;
	function<void(int, int)> solveSudoku = [&] (int curRow, int curCol) {
		if (!ok) {
			tie(curRow, curCol) = make_pair(curRow + (curCol == 9), curCol % 9);
			if (curRow == 9) {
				solvedSudoku = sudoku;
				ok = true;
			} else if (sudoku[curRow][curCol]) {
				solveSudoku(curRow, curCol + 1);
			} else {
				for (int i = 1; i < 10; i ++) {
					if (!square[curRow / 3][curCol / 3][i] && !row[curRow][i] && !col[curCol][i]) {
						square[curRow / 3][curCol / 3][i] = row[curRow][i] = col[curCol][i] = true;
						sudoku[curRow][curCol] = i;
						solveSudoku(curRow, curCol + 1);
						sudoku[curRow][curCol] = 0;
						square[curRow / 3][curCol / 3][i] = row[curRow][i] = col[curCol][i] = false;
					}
				}
			}
		}
	};
	while (cin >> s >> s) {
		square = vector<vector<vector<bool>>>(3, vector<vector<bool>>(3, vector<bool>(10)));
		row = col = vector<vector<bool>>(9, vector<bool>(10));
		sudoku = vector<vector<int>>(9, vector<int>(9));
		ok = false;
		for (int i = 0; i < 9; i ++) {
			cin >> s;
			for (int j = 0; j < 9; j ++) {
				int num = s[j] - '0';
				sudoku[i][j] = num;
				square[i / 3][j / 3][num] = row[i][num] = col[j][num] = true;
			}
		}
		solveSudoku(0, 0);
		res += solvedSudoku[0][0] * 100 + solvedSudoku[0][1] * 10 + solvedSudoku[0][2];
	}
	cin.clear();
	return res;
}

//	Title:	Problem 96 - Su Doku
//	URL:	https://projecteuler.net/problem=96
//	Input:	PE096()
//	Output:	24702
//	Status:	Solved
//	Lang:	C++
