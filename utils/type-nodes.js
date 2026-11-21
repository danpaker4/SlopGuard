export function someUnionMember(node, matchesType) {
  if (!node) {
    return false;
  }

  return node.type === 'TSUnionType'
    ? node.types.some((member) => someUnionMember(member, matchesType))
    : matchesType(node);
}
