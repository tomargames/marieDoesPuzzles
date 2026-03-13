#!python
"""
Created on 2/20/26 by marie
generic index.py to control access to files in the folder. will build a directory tree with links
#!/usr/bin/python3
#!C:\ProgramData\Anaconda3\python.exe#!/Users/tomar/Anaconda3/python.exe
@author: marie
"""
import os
import json

print("Content-type: text/html \n")
print('''
<html><head><title>marieDoesPuzzles</title>
	<script src="marieDoesPuzzles.js"></script>
	<script src="../../tomar/js/utils.js"></script>
	<LINK REL='StyleSheet' HREF="marieDoesPuzzles.css"  TYPE='text/css' TITLE='ToMarStyle' MEDIA='screen'>
	<link href='//fonts.googleapis.com/css?family=Didact Gothic' rel='stylesheet'>
	<meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body>
<div id="app">	  
''')
# build a directory structure that is puzzlesByMarie/game/difficulty/videoFile, then traverse it to display links
games = os.listdir()
tree = {}
garbage = {'.', '_'}
for game in games:
	if not any (garbageChar in game for garbageChar in garbage):
		game = game.strip("._")
		tree[game] = {}
		difficulties = os.listdir(game)
		for difficulty in difficulties:
			if not any (garbageChar in difficulty for garbageChar in garbage):
				tree[game][difficulty] = []
				videos = sorted(os.listdir(f'{game}/{difficulty}'), reverse=True)
				for video in videos:
					vid = video.find(".mp4")
					if vid > -1:
						tree[game][difficulty].append(video[0: vid])
print(f'''
<script>
const tree = {json.dumps(tree)};	  
displayLinks();
</script>
</div></body></html>
''')
