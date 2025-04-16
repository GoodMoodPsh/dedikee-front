#!/bin/sh

SWAGGER_SPEC_INPUT=$1
GENERATOR_OUTPUT_PATH=".tmp"
MODELS_PATH="$GENERATOR_OUTPUT_PATH/model"
OUTPUT_PATH="apps/front/src/app/models/api"

rm -rf $GENERATOR_OUTPUT_PATH
rm -rf $OUTPUT_PATH
yarn openapi-generator-cli generate -g typescript-angular -i $SWAGGER_SPEC_INPUT -o $GENERATOR_OUTPUT_PATH --additional-properties=supportsES6=true,fileNaming=kebab-case,enumNameSuffix=,stringEnums=true,enumPropertyNaming=camelCase
cp -R $MODELS_PATH $OUTPUT_PATH
mv "$OUTPUT_PATH/models.ts" "$OUTPUT_PATH/index.ts"
