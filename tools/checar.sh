#!/usr/bin/env bash
# uso (dentro do projeto): ../../tools/checar.sh  -> resumo do hyperframes check
source "$(dirname "${BASH_SOURCE[0]}")/env.sh"
hyperframes check --json 2>/dev/null | python3 -I -c "
import json,sys
d=json.load(sys.stdin); print('ok',d['ok']); seen=set()
def walk(o):
    if isinstance(o,dict):
        if 'code' in o and 'severity' in o:
            l=f\"{o['severity']} {o['code']} t={o.get('time')} {o.get('selector','')} {str(o.get('message'))[:230]}\"
            if l not in seen: seen.add(l); print(l)
        for v in o.values(): walk(v)
    elif isinstance(o,list):
        for v in o: walk(v)
walk(d)"
