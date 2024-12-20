#

## Generate component

```shell
export COMPONENT=
yarn nx g @nx/angular:component src/app/components/$COMPONENT/$COMPONENT --name $COMPONENT --skipTests -c "OnPush"
```

### Generate svg component

```shell
export COMPONENT=
yarn nx g @nx/angular:component src/app/components/svg/$COMPONENT --name $COMPONENT --skipTests -t -s -c "OnPush"
```
