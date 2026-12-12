FROM ghcr.io/amacneil/dbmate:2.39.0@sha256:cf738768465232029c7f74bf0512f8e7d3a50e074ee59dcdc36843b5916b46a4 AS dbmate

FROM gcr.io/distroless/static-debian13:nonroot AS runtime

WORKDIR /beanquest

COPY --from=dbmate /usr/local/bin/dbmate /usr/local/bin/dbmate
COPY db/migrations/ ./db/migrations/

ENV DBMATE_NO_DUMP_SCHEMA=true

ENTRYPOINT ["/usr/local/bin/dbmate", "--wait"]
CMD ["migrate"]
