PORT ?= 5173
HOST_IP := $(shell ip -4 route get 1.1.1.1 | awk '{for (i=1;i<=NF;i++) if ($$i=="src") {print $$(i+1); exit}}')

dev:
	npm run dev -- --port $(PORT)

qr:
	evenhub qr --url "http://$(HOST_IP):$(PORT)"

simulator:
	npm run simulate
