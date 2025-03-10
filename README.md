#

## Generate component

```shell
export COMPONENT=
export APP=front
yarn nx g @nx/angular:component apps/$APP/src/app/components/$COMPONENT/$COMPONENT --name $COMPONENT --skipTests -c "OnPush"
```

### Generate svg component

```shell
export COMPONENT=
export APP=front
yarn nx g @nx/angular:component apps/$APP/src/app/components/svg/$COMPONENT-svg --name $COMPONENT-svg --skipTests -t -s -c "OnPush"
```
