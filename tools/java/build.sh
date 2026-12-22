#!/bin/sh
# Builds vendor/java/judge.jar (Java 17 bytecode, what CheerpJ runs). Rerun after changing a .java file here.
set -e
cd "$(dirname "$0")"
out=$(mktemp -d)
javac --release 17 -g -d "$out" ListNode.java TreeNode.java Judge.java
mkdir -p ../../vendor/java
(cd "$out" && jar --create --file judge.jar --date=2026-01-01T00:00:00Z *.class)
cp "$out/judge.jar" ../../vendor/java/judge.jar
rm -rf "$out"
echo "wrote vendor/java/judge.jar"
