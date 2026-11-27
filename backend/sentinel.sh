#!/bin/bash

OUTPUT=$(ps -fea | grep node | grep index.js)
NODE="node"
if echo "$OUTPUT" | grep "$NODE"; then
  echo "It's there."
else
  echo "It's not there"
  cd /home/consul17/consultainfantiljuvenil/backend/
  nohup /home/consul17/bin/node index.js > ./nohup.out &
fi
