docker build -t meenalmate/invitation-web:v1 .
docker push meenalmate/invitation-web:v1
kubectl apply -f depserv.yaml
